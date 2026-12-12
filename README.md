# ام هاشم (Om Hashem) — Restaurant Platform

Next.js 15 (App Router) · React 19 · TypeScript · modular CSS (logical properties, RTL-first).

## Run (easiest: double-click `start-windows.bat` or `start-mac.command`)
```bash
npm install
npm run dev          # open http://localhost:3000/ar
npm run build && npm start
npm test             # unit tests (money, cart, storage validation)
```
End-to-end checks (needs `pip install playwright` + a Chromium, server on :3100):
`python3 tests/e2e/phase1.py`

## Deploy to GitHub Pages
GitHub Pages serves static files only, so the site is built as a static export by `.github/workflows/deploy.yml`.
1. Push the project to the `main` branch (all files, including the `.github` folder).
2. Repo → **Settings → Pages → Build and deployment → Source: _GitHub Actions_** (NOT "Deploy from a branch" — that shows this README through Jekyll).
3. Wait for the workflow in the **Actions** tab to finish. The site is then at `https://<user>.github.io/<repo>/`. The workflow runs TypeScript checks and unit tests before publishing.

Manual static build: `STATIC_EXPORT=1 NEXT_PUBLIC_BASE_PATH=/om-Hashem npm run build` → output in `out/`. Copy the supplied `index.html` to `out/index.html` and create an empty `out/.nojekyll` file before uploading manually. Do not set `assetPrefix`; Next.js applies `basePath` to its generated assets automatically.
Note: the admin dashboard and order API (Phase 5) need a real server/database, so they cannot run on GitHub Pages; the storefront can.

## Status — Phase 1 of 7 (Foundation & design system)
Done: design tokens, RTL/LTR i18n (`/ar` default, `/en`), self-hosted fonts, header + mobile drawer,
footer, back-to-top, toasts, cart store (persisted, validated) + drawer, motion system.

### Temporary items (all labelled in the UI, removed in later phases)
| Item | File | Replaced in |
|---|---|---|
| Home = design-system preview, incl. test-cart buttons | `src/app/[locale]/page.tsx`, `components/ui/PreviewTools.tsx`, `styles/preview.css` | Phase 4 |
| Menu / Offers / About / Contact = "under construction" page | `src/app/[locale]/[...rest]/page.tsx` | Phase 2 (menu), Phase 4 (rest) |
| Typographic wordmark + arch mark | `components/ui/Wordmark.tsx` | when the official logo is supplied |
| Footer summary sentence (DRAFT) | `i18n/dictionaries.ts` → `footer.summary` | when you approve final copy |

### Business data (only what you provided)
`src/config/restaurant.ts`: name, phone/WhatsApp `01060808085`, Maps link, hours `1:00 to 10:00`.
**Not provided, therefore not shown:** address, social links, AM/PM + days, menu, prices, offers, delivery zones/fees, logo.
