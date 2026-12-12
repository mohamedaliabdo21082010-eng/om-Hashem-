"""Phase 1 end-to-end checks (Playwright). Run: python3 tests/e2e/phase1.py  (server on :3100)"""
import sys
from playwright.sync_api import sync_playwright

BASE = "http://localhost:3100"
results = []
def check(name, ok, detail=""):
    results.append((name, bool(ok), detail))
    print(("PASS " if ok else "FAIL ") + name + (f"  [{detail}]" if detail and not ok else ""))

VIEWPORTS = {"small-phone": (360, 640), "large-phone": (430, 932), "tablet": (820, 1180), "laptop": (1366, 768), "wide": (1920, 1080)}

with sync_playwright() as p:
    browser = p.chromium.launch()

    # ---- 1. Layout / overflow / console across viewports and both locales
    for locale in ("ar", "en"):
        for vp, (w, h) in VIEWPORTS.items():
            ctx = browser.new_context(viewport={"width": w, "height": h})
            page = ctx.new_page()
            errors = []
            page.on("console", lambda m: errors.append(m.text) if m.type in ("error",) else None)
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.on("requestfailed", lambda r: errors.append("reqfail " + r.url))
            for path in ("", "/menu", "/offers", "/about", "/contact"):
                page.goto(f"{BASE}/{locale}{path}", wait_until="networkidle")
                overflow = page.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
                check(f"no horizontal overflow {locale}{path or '/'} @{vp}", overflow <= 0, f"overflow={overflow}")
            check(f"no console errors {locale} @{vp}", not errors, "; ".join(errors)[:200])
            if vp in ("small-phone", "laptop"):
                page.goto(f"{BASE}/{locale}", wait_until="networkidle")
                page.wait_for_timeout(1500)
                page.screenshot(path=f"/tmp/shots/{locale}-{vp}.png")
            ctx.close()

    # ---- 2. Direction + fonts
    ctx = browser.new_context(viewport={"width": 1366, "height": 768}); page = ctx.new_page()
    page.goto(f"{BASE}/ar", wait_until="networkidle")
    check("ar is rtl", page.evaluate("document.documentElement.dir") == "rtl")
    fonts = page.evaluate("""async()=>{await document.fonts.ready;return [...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family.replace(/"/g,''))}""")
    check("Cairo loaded", any("Cairo" in f for f in fonts), str(fonts))
    check("IBM Plex Sans Arabic loaded", any("IBM Plex" in f for f in fonts), str(fonts))
    page.goto(f"{BASE}/en", wait_until="networkidle")
    check("en is ltr", page.evaluate("document.documentElement.dir") == "ltr")

    # ---- 3. Desktop header: links, active state, language switch
    page.goto(f"{BASE}/ar/menu", wait_until="networkidle")
    active = page.locator(".hdr__nav a[aria-current='page']").inner_text()
    check("active nav = menu", "قائمة الطعام" in active, active)
    check("burger hidden on desktop", not page.locator(".hdr__burger").is_visible())
    check("desktop CTA visible", page.locator(".hdr__cta").is_visible())
    page.locator(".hdr__lang").click(); page.wait_for_url("**/en/menu")
    check("language switch keeps page (/en/menu)", page.url.endswith("/en/menu"))
    check("en html dir flipped", page.evaluate("document.documentElement.dir") == "ltr")
    page.goto(f"{BASE}/ar", wait_until="networkidle")
    for key, label in (("tel:+201060808085", "tel"), ("https://wa.me/201060808085", "wa"), ("https://maps.app.goo.gl/yh4nLdw3rUV1nLmG7", "maps")):
        check(f"footer link {label}", page.locator(f"footer a[href='{key}']").count() == 1)
    check("footer has no invented address/social", page.locator("footer a[href*='facebook'], footer a[href*='instagram']").count() == 0)
    # every internal link resolves (no broken routes)
    hrefs = set(page.evaluate("[...document.querySelectorAll('a[href^=\"/\"]')].map(a=>a.getAttribute('href'))"))
    bad = []
    for h in hrefs:
        r = page.request.get(BASE + h)
        if r.status >= 400: bad.append((h, r.status))
    check("all internal links resolve", not bad, str(bad))
    ctx.close()

    # ---- 4. Mobile: drawer behaviour
    ctx = browser.new_context(viewport={"width": 390, "height": 800}); page = ctx.new_page()
    page.goto(f"{BASE}/ar", wait_until="networkidle")
    check("burger visible on mobile", page.locator(".hdr__burger").is_visible())
    check("desktop nav hidden on mobile", not page.locator(".hdr__nav").is_visible())
    page.locator(".hdr__burger").click(); page.wait_for_timeout(700)
    drawer = page.locator("#mobile-nav")
    check("drawer opens", drawer.get_attribute("data-open") == "true")
    box = drawer.bounding_box()
    check("RTL drawer slides from the right (start) edge", box and box["x"] + box["width"] >= 389, str(box))
    check("focus moved into drawer", page.evaluate("document.querySelector('#mobile-nav').contains(document.activeElement)"))
    check("page scroll locked", page.evaluate("getComputedStyle(document.documentElement).overflow") == "hidden")
    page.screenshot(path="/tmp/shots/ar-mobile-drawer.png")
    for _ in range(12): page.keyboard.press("Tab")
    check("focus trapped in drawer", page.evaluate("document.querySelector('#mobile-nav').contains(document.activeElement)"))
    page.keyboard.press("Escape"); page.wait_for_timeout(700)
    check("Escape closes drawer", drawer.get_attribute("data-open") == "false")
    check("focus returned to burger", page.evaluate("document.activeElement.classList.contains('hdr__burger')"))
    page.locator(".hdr__burger").click(); page.wait_for_timeout(600)
    page.locator("#mobile-nav a", has_text="العروض والخصومات").click(); page.wait_for_url("**/ar/offers"); page.wait_for_timeout(700)
    check("drawer link navigates + closes", drawer.get_attribute("data-open") == "false" and page.url.endswith("/ar/offers"))
    touch_ok = page.evaluate("""()=>[...document.querySelectorAll('.hdr button, .hdr a, .cart-btn')].filter(e=>e.offsetParent).every(e=>{const r=e.getBoundingClientRect();return r.width>=44&&r.height>=44})""")
    check("header tap targets >= 44px", touch_ok)
    ctx.close()

    # ---- 5. Cart: add, steppers, remove, persistence, corrupted storage, cross-state
    ctx = browser.new_context(viewport={"width": 390, "height": 800}); page = ctx.new_page()
    page.goto(f"{BASE}/ar", wait_until="networkidle")
    badge = page.locator(".cart-btn__badge")
    check("badge hidden at 0", badge.get_attribute("data-count") == "0")
    page.locator(".cart-btn").click(); page.wait_for_timeout(700)
    check("empty state shown", page.locator(".cart-empty").is_visible())
    page.screenshot(path="/tmp/shots/ar-mobile-cart-empty.png")
    page.keyboard.press("Escape"); page.wait_for_timeout(600)
    page.get_by_role("button", name="أضف صنفًا تجريبيًا للسلة").click()
    page.wait_for_timeout(300)
    check("toast shown on add", page.locator(".toast").count() >= 1)
    check("badge = 1", badge.get_attribute("data-count") == "1")
    page.get_by_role("button", name="أضف صنفًا تجريبيًا للسلة").click()
    check("same item merges (badge = 2)", badge.get_attribute("data-count") == "2")
    page.locator(".cart-btn").click(); page.wait_for_timeout(700)
    check("one merged line", page.locator(".cart-line").count() == 1)
    page.locator(".stepper button[aria-label='زيادة الكمية']").click()
    check("increment -> badge 3", badge.get_attribute("data-count") == "3")
    sub = page.locator(".cart-subtotal strong").inner_text()
    check("subtotal = 30 ج.م (3 x 10)", "٣٠" in sub or "30" in sub, sub)
    page.screenshot(path="/tmp/shots/ar-mobile-cart-filled.png")
    for _ in range(2): page.locator(".stepper button[aria-label='تقليل الكمية']").click()
    check("decrement -> badge 1", badge.get_attribute("data-count") == "1")
    page.reload(wait_until="networkidle"); page.wait_for_timeout(500)
    check("cart persists across reload", page.locator(".cart-btn__badge").get_attribute("data-count") == "1")
    page.goto(f"{BASE}/en/menu", wait_until="networkidle"); page.wait_for_timeout(400)
    check("cart persists across pages/locales", page.locator(".cart-btn__badge").get_attribute("data-count") == "1")
    page.locator(".cart-btn").click(); page.wait_for_timeout(700)
    page.locator(".cart-line .icon-btn").click(); page.wait_for_timeout(300)
    check("remove -> empty state", page.locator(".cart-empty").is_visible())
    check("remove -> badge 0", page.locator(".cart-btn__badge").get_attribute("data-count") == "0")
    ctx.close()

    # corrupted / hostile storage must not crash
    ctx = browser.new_context(viewport={"width": 390, "height": 800}); page = ctx.new_page()
    errs = []; page.on("pageerror", lambda e: errs.append(str(e)))
    page.goto(f"{BASE}/ar", wait_until="networkidle")
    for payload in ("{not json", '{"a":1}', '[{"itemId":5},null,"x"]', '[{"itemId":"a","name":{"ar":"x","en":"x"},"unitPrice":-5,"quantity":1}]', '[{"itemId":"a","name":{"ar":"x","en":"x"},"unitPrice":100,"quantity":9999999}]'):
        page.evaluate("p=>localStorage.setItem('omhashem.cart.v1',p)", payload)
        page.reload(wait_until="networkidle"); page.wait_for_timeout(300)
        count = page.locator(".cart-btn__badge").get_attribute("data-count")
        check(f"corrupted storage safe: {payload[:28]}", not errs and count in ("0", "99"), f"count={count} errs={errs}")
    ctx.close()

    # ---- 6. Back to top
    ctx = browser.new_context(viewport={"width": 390, "height": 800}); page = ctx.new_page()
    page.goto(f"{BASE}/ar", wait_until="networkidle")
    check("back-to-top hidden at top", page.locator(".to-top").get_attribute("data-visible") == "false")
    page.mouse.wheel(0, 1600); page.wait_for_timeout(500)
    check("back-to-top appears after scroll", page.locator(".to-top").get_attribute("data-visible") == "true")
    check("header sticky + scrolled state", page.locator(".hdr").get_attribute("data-scrolled") == "true" and page.locator(".hdr").bounding_box()["y"] == 0)
    page.locator(".to-top").click(); page.wait_for_timeout(1500)
    check("back-to-top scrolls to top", page.evaluate("window.scrollY") < 5)
    ctx.close()

    # ---- 7. Reduced motion: reveals must not hide content
    ctx = browser.new_context(viewport={"width": 390, "height": 800}, reduced_motion="reduce"); page = ctx.new_page()
    page.goto(f"{BASE}/ar", wait_until="networkidle")
    page.evaluate("window.scrollTo(0, document.body.scrollHeight)"); page.wait_for_timeout(400)
    hidden = page.evaluate("[...document.querySelectorAll('[data-reveal]')].filter(e=>getComputedStyle(e).opacity==='0').length")
    check("reduced motion: nothing stays hidden", hidden == 0, str(hidden))
    ctx.close()

    # ---- 8. No-JS: content visible
    ctx = browser.new_context(java_script_enabled=False); page = ctx.new_page()
    page.goto(f"{BASE}/ar", wait_until="load")
    check("no-JS: SSR content visible", page.locator("h1").inner_text().strip() == "ام هاشم")
    ctx.close()
    browser.close()

fails = [r for r in results if not r[1]]
print(f"\n{len(results)-len(fails)}/{len(results)} passed")
sys.exit(1 if fails else 0)
