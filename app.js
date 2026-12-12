/* ام هاشم — الموقع الثابت (بدون بناء). كل الأسعار تُحسب من menu-data.js وليس من أي قيمة مخزّنة. */
(function () {
  'use strict';
  var C = window.OM_CONFIG, D = window.OM_DATA;
  var CART_KEY = 'omhashem.static.cart.v1', LANG_KEY = 'omhashem.lang';

  /* ---------------- النصوص ---------------- */
  var T = {
    ar: {
      nav_home: 'الصفحة الرئيسية', nav_menu: 'قائمة الطعام', nav_offers: 'العروض والخصومات', nav_about: 'من نحن', nav_contact: 'تواصل معنا',
      nav_main: 'التنقل الرئيسي', open_menu: 'فتح القائمة', close: 'إغلاق', skip: 'تخطَّ إلى المحتوى',
      order_now: 'اطلب الآن', view_menu: 'تصفح القائمة', add: 'أضف', choose: 'اختر', out: 'غير متاح حاليًا', add_to_cart: 'أضف إلى السلة',
      tagline: 'اطلب أطباقك المفضلة بسهولة عبر الموقع أو واتساب.', hours_l: 'مواعيد العمل', hours_from_to: 'من {a} إلى {b}',
      hours_unconf: 'سيتم تأكيد الفترة (ص/م) وأيام العمل قريبًا.',
      sample_bar: 'الأصناف والأسعار والعروض الظاهرة بيانات تجريبية لعرض طريقة عمل الموقع فقط، وليست قائمة ام هاشم الحقيقية.',
      sample_tag: 'عيّنة', best: 'الأكثر طلبًا', is_new: 'جديد', off: 'خصم', save_pct: 'وفّر {p}%',
      sec_cats: 'أقسام القائمة', sec_best: 'الأكثر طلبًا', sec_offers: 'عروض خاصة', sec_about: 'عن المطعم', sec_why: 'لماذا نحن', sec_loc: 'الموقع والتواصل', view_all: 'عرض الكل',
      items_n: '{n} صنف', photo_soon: 'الصورة قريبًا',
      why1t: 'طلب سهل وسريع', why1d: 'اختر أطباقك وأرسل طلبك في خطوات قليلة.', why2t: 'قائمة واضحة', why2d: 'أسعار وأوصاف واضحة لكل صنف.', why3t: 'تواصل مباشر', why3d: 'اتصل أو راسلنا على واتساب بنقرة واحدة.',
      about_story: 'قصة المطعم', about_vision: 'رؤيتنا', about_mission: 'رسالتنا', about_pending: 'سيتم إضافة هذا النص قريبًا بصياغة صاحب المطعم.',
      more_about: 'المزيد عنا',
      menu_title: 'قائمة الطعام', search_ph: 'ابحث عن طبق...', search_l: 'بحث', sort_l: 'الترتيب', sort_def: 'الترتيب الافتراضي', sort_asc: 'السعر: من الأقل', sort_desc: 'السعر: من الأعلى',
      all: 'الكل', f_best: 'الأكثر طلبًا', f_new: 'الجديد', load_more: 'عرض المزيد', no_results: 'لا توجد نتائج', no_results_d: 'جرّب كلمة أخرى أو غيّر الفلاتر.', reset: 'إعادة ضبط',
      offers_title: 'العروض والخصومات', offers_none: 'لا توجد عروض متاحة حاليًا', offers_none_d: 'تابعنا قريبًا لعروض جديدة.', offer_includes: 'يشمل:', offer_until: 'ينتهي في {d}', add_offer: 'أضف العرض للسلة',
      contact_title: 'تواصل معنا', call: 'اتصل بنا', whatsapp: 'واتساب', maps: 'افتح الموقع على الخريطة', address: 'العنوان', social: 'حسابات التواصل',
      cart: 'سلة الطلبات', cart_open: 'فتح السلة', cart_count: 'عدد الأصناف', cart_empty: 'سلتك فارغة', cart_empty_d: 'أضف أطباقك المفضلة من القائمة وستظهر هنا.',
      subtotal: 'المجموع الفرعي', discount: 'الخصم', delivery: 'رسوم التوصيل', delivery_tbd: 'تُحدَّد عند التأكيد', free: 'مجاني', total: 'الإجمالي',
      checkout: 'إتمام الطلب', clear: 'تفريغ السلة', clear_t: 'تفريغ السلة؟', clear_d: 'سيتم حذف كل الأصناف من السلة.', yes_clear: 'نعم، فرّغ', cancel: 'إلغاء',
      remove: 'إزالة الصنف', inc: 'زيادة الكمية', dec: 'تقليل الكمية', qty: 'الكمية', unavail_line: 'لم يعد متاحًا — أزله للمتابعة.', extras: 'الإضافات', note: 'ملاحظات للطبق (اختياري)', note_ph: 'مثال: بدون بصل',
      added: 'تمت الإضافة إلى السلة', removed: 'تمت إزالة الصنف', cleared: 'تم تفريغ السلة', storage_err: 'تعذّر حفظ السلة على هذا الجهاز. ستبقى متاحة حتى تغلق الصفحة.',
      co_title: 'إتمام الطلب', co_info: 'بيانات الطلب', co_name: 'الاسم', co_phone: 'رقم الهاتف', co_phone_h: 'مثال: 01012345678', co_method: 'طريقة الاستلام',
      delivery_m: 'توصيل', pickup_m: 'استلام من المطعم', co_area: 'المنطقة', co_addr: 'العنوان (الشارع والمبنى)', co_addr_n: 'تفاصيل إضافية (الدور، الشقة، علامة مميزة)', co_time: 'وقت الوصول المتوقع للاستلام',
      co_notes: 'ملاحظات على الطلب (اختياري)', co_summary: 'ملخص الطلب', co_confirm: 'تأكيد وإرسال عبر واتساب',
      e_req: 'هذا الحقل مطلوب', e_phone: 'اكتب رقم موبايل مصري صحيحًا (مثل 01012345678)', e_name: 'اكتب اسمك (حرفان على الأقل)', e_min: 'الحد الأدنى للتوصيل {a}', e_cart_empty: 'السلة فارغة. أضف أصنافًا أولًا.', e_bad_lines: 'بعض الأصناف لم تعد متاحة. أزلها من السلة للمتابعة.',
      co_wa_note: 'سيفتح واتساب برسالة جاهزة. لن يصل طلبك للمطعم إلا بعد أن تضغط «إرسال» داخل واتساب.',
      delivery_fee_note: 'رسوم التوصيل ستُحدَّد من المطعم عند تأكيد الطلب.',
      done_title: 'الرسالة جاهزة في واتساب', done_d: 'لم يُرسَل طلبك بعد. أكمل الإرسال بالضغط على «إرسال» داخل واتساب، وبعدها يصل الطلب للمطعم ويؤكده معك.',
      done_again: 'فتح واتساب مرة أخرى', done_finish: 'تم الإرسال — فرّغ السلة', done_back: 'العودة للقائمة', done_keep: 'سلتك ما زالت محفوظة إلى أن تفرّغها.',
      nf_t: 'الصفحة غير موجودة', nf_d: 'الرابط غير متاح.', home: 'الرئيسية', to_top: 'العودة إلى أعلى الصفحة', rights: 'جميع الحقوق محفوظة', lang_btn: 'English', lang_label: 'Switch language to English',
      currency: 'ج.م', pickup_t: 'استلام', delivery_t: 'توصيل'
    },
    en: {
      nav_home: 'Home', nav_menu: 'Menu', nav_offers: 'Offers & Discounts', nav_about: 'About Us', nav_contact: 'Contact Us',
      nav_main: 'Main navigation', open_menu: 'Open menu', close: 'Close', skip: 'Skip to content',
      order_now: 'Order now', view_menu: 'View menu', add: 'Add', choose: 'Choose', out: 'Currently unavailable', add_to_cart: 'Add to cart',
      tagline: 'Order your favorite dishes easily through the website or WhatsApp.', hours_l: 'Opening hours', hours_from_to: '{a} to {b}',
      hours_unconf: 'AM/PM and opening days will be confirmed soon.',
      sample_bar: 'Items, prices and offers shown are sample data to demonstrate how the site works — not the real Om Hashem menu.',
      sample_tag: 'Sample', best: 'Best seller', is_new: 'New', off: 'Off', save_pct: 'Save {p}%',
      sec_cats: 'Menu categories', sec_best: 'Best sellers', sec_offers: 'Special offers', sec_about: 'About the restaurant', sec_why: 'Why choose us', sec_loc: 'Location & contact', view_all: 'View all',
      items_n: '{n} items', photo_soon: 'Photo coming soon',
      why1t: 'Quick, easy ordering', why1d: 'Pick your dishes and send your order in a few steps.', why2t: 'Clear menu', why2d: 'Clear prices and descriptions for every item.', why3t: 'Direct contact', why3d: 'Call or message us on WhatsApp in one tap.',
      about_story: 'Our story', about_vision: 'Our vision', about_mission: 'Our mission', about_pending: 'This text will be added soon in the owner’s own words.',
      more_about: 'More about us',
      menu_title: 'Menu', search_ph: 'Search for a dish...', search_l: 'Search', sort_l: 'Sort', sort_def: 'Default order', sort_asc: 'Price: low to high', sort_desc: 'Price: high to low',
      all: 'All', f_best: 'Best sellers', f_new: 'New', load_more: 'Load more', no_results: 'No results', no_results_d: 'Try another word or change the filters.', reset: 'Reset',
      offers_title: 'Offers & Discounts', offers_none: 'No offers right now', offers_none_d: 'Check back soon for new offers.', offer_includes: 'Includes:', offer_until: 'Ends {d}', add_offer: 'Add offer to cart',
      contact_title: 'Contact Us', call: 'Call us', whatsapp: 'WhatsApp', maps: 'Open location on Maps', address: 'Address', social: 'Social media',
      cart: 'Your order', cart_open: 'Open cart', cart_count: 'Items in cart', cart_empty: 'Your cart is empty', cart_empty_d: 'Add your favorite dishes from the menu and they will appear here.',
      subtotal: 'Subtotal', discount: 'Discount', delivery: 'Delivery fee', delivery_tbd: 'Set on confirmation', free: 'Free', total: 'Total',
      checkout: 'Checkout', clear: 'Clear cart', clear_t: 'Clear the cart?', clear_d: 'All items will be removed from your cart.', yes_clear: 'Yes, clear', cancel: 'Cancel',
      remove: 'Remove item', inc: 'Increase quantity', dec: 'Decrease quantity', qty: 'Quantity', unavail_line: 'No longer available — remove it to continue.', extras: 'Extras', note: 'Notes for this dish (optional)', note_ph: 'e.g. no onions',
      added: 'Added to cart', removed: 'Item removed', cleared: 'Cart cleared', storage_err: 'Could not save your cart on this device. It stays until you close the page.',
      co_title: 'Checkout', co_info: 'Order details', co_name: 'Name', co_phone: 'Phone number', co_phone_h: 'e.g. 01012345678', co_method: 'Receiving method',
      delivery_m: 'Delivery', pickup_m: 'Pickup from restaurant', co_area: 'Area', co_addr: 'Address (street & building)', co_addr_n: 'More details (floor, apartment, landmark)', co_time: 'Expected pickup arrival time',
      co_notes: 'Order notes (optional)', co_summary: 'Order summary', co_confirm: 'Confirm & send via WhatsApp',
      e_req: 'This field is required', e_phone: 'Enter a valid Egyptian mobile number (e.g. 01012345678)', e_name: 'Enter your name (at least 2 characters)', e_min: 'Minimum delivery order is {a}', e_cart_empty: 'Your cart is empty. Add items first.', e_bad_lines: 'Some items are no longer available. Remove them to continue.',
      co_wa_note: 'WhatsApp will open with a ready message. The restaurant only receives your order after you press “Send” inside WhatsApp.',
      delivery_fee_note: 'The delivery fee will be set by the restaurant when confirming your order.',
      done_title: 'Your message is ready in WhatsApp', done_d: 'Your order has not been sent yet. Press “Send” inside WhatsApp to complete it — then the restaurant receives it and confirms with you.',
      done_again: 'Open WhatsApp again', done_finish: 'Sent — clear my cart', done_back: 'Back to menu', done_keep: 'Your cart stays saved until you clear it.',
      nf_t: 'Page not found', nf_d: 'This link is not available.', home: 'Home', to_top: 'Back to top', rights: 'All rights reserved', lang_btn: 'العربية', lang_label: 'التبديل إلى اللغة العربية',
      currency: 'EGP', pickup_t: 'Pickup', delivery_t: 'Delivery'
    }
  };

  /* ---------------- الحالة ---------------- */
  var state = {
    lang: 'ar', cart: [], warned: false,
    menu: { cat: 'all', q: '', sort: 'def', best: false, isNew: false, shown: C.pageSize || 9 },
    modal: null, co: { name: '', phone: '', method: 'delivery', area: '', addr: '', addrN: '', time: '', notes: '' },
    lastWa: null
  };
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }
  var savedLang = lsGet(LANG_KEY); if (savedLang === 'en' || savedLang === 'ar') state.lang = savedLang;

  function t(k, v) {
    var s = (T[state.lang] && T[state.lang][k]) || T.ar[k] || k;
    if (v) for (var x in v) s = s.split('{' + x + '}').join(v[x]);
    return s;
  }
  function L(o) { return o ? (o[state.lang] || o.ar || o.en || '') : ''; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  /* ---------------- المال (بالقروش كأعداد صحيحة) ---------------- */
  function toPi(egp) { var n = Number(egp); return isFinite(n) && n >= 0 ? Math.round(n * 100) : 0; }
  function numFmt(n) { return new Intl.NumberFormat(state.lang === 'ar' ? 'ar-EG' : 'en-EG').format(n); }
  function fmt(pi) {
    pi = (typeof pi === 'number' && isFinite(pi) && pi >= 0) ? pi : 0;
    var frac = pi % 100 !== 0, n = new Intl.NumberFormat(state.lang === 'ar' ? 'ar-EG' : 'en-EG', { minimumFractionDigits: frac ? 2 : 0, maximumFractionDigits: 2 }).format(pi / 100);
    return state.lang === 'ar' ? n + ' ' + t('currency') : t('currency') + ' ' + n;
  }
  function clampQ(v) { v = Math.trunc(Number(v)); return isFinite(v) ? Math.min(99, Math.max(1, v)) : 1; }

  /* ---------------- البيانات ---------------- */
  function findItem(id) { return D.items.filter(function (i) { return i.id === id; })[0]; }
  function findOffer(id) { return D.offers.filter(function (o) { return o.id === id; })[0]; }
  function offerLive(o) {
    if (!o || o.active === false) return false;
    var now = new Date();
    if (o.startDate && new Date(o.startDate + 'T00:00:00') > now) return false;
    if (o.endDate && new Date(o.endDate + 'T23:59:59') < now) return false;
    return true;
  }
  function liveOffers() { return D.offers.filter(offerLive); }
  function pct(o) { var a = toPi(o.originalPrice), b = toPi(o.price); return a > 0 && b < a ? Math.round((a - b) / a * 100) : 0; }
  function itemUnit(it) { return it.salePrice != null && toPi(it.salePrice) < toPi(it.price) ? toPi(it.salePrice) : toPi(it.price); }

  /* ---------------- السلة ---------------- */
  function lineKey(type, id, a, n) { return type + '|' + id + '|' + a.join('+') + '|' + n.trim().toLowerCase(); }
  function sanLine(l) {
    if (!l || typeof l !== 'object' || typeof l.id !== 'string') return null;
    var type = l.type === 'offer' ? 'offer' : 'item';
    var a = Array.isArray(l.a) ? l.a.filter(function (x, i, arr) { return typeof x === 'string' && arr.indexOf(x) === i; }).sort() : [];
    var n = typeof l.n === 'string' ? l.n.slice(0, 140) : '';
    return { k: lineKey(type, l.id, a, n), type: type, id: l.id, q: clampQ(l.q), a: a, n: n };
  }
  function loadCart() {
    try { var r = JSON.parse(lsGet(CART_KEY)); return Array.isArray(r) ? r.map(sanLine).filter(Boolean) : []; } catch (e) { return []; }
  }
  function saveCart() {
    if (!lsSet(CART_KEY, JSON.stringify(state.cart)) && !state.warned) { state.warned = true; toast(t('storage_err'), 'error'); }
  }
  /* يُعيد تسعير سطر من بيانات القائمة. ok=false إذا لم يعد متاحًا. */
  function priceLine(l) {
    var r = { l: l, ok: false, name: { ar: 'صنف غير متاح', en: 'Unavailable item' }, unit: 0, orig: 0, opts: [] };
    if (l.type === 'offer') {
      var o = findOffer(l.id); if (!o) return r;
      r.name = o.name; if (!offerLive(o)) return r;
      r.ok = true; r.unit = toPi(o.price); r.orig = Math.max(toPi(o.originalPrice), toPi(o.price)); return r;
    }
    var it = findItem(l.id); if (!it) return r;
    r.name = it.name; if (!it.available) return r;
    var add = 0;
    for (var i = 0; i < l.a.length; i++) {
      var ao = (it.addOns || []).filter(function (x) { return x.id === l.a[i]; })[0];
      if (!ao) return r;
      add += toPi(ao.price); r.opts.push(ao.name);
    }
    r.ok = true; r.unit = itemUnit(it) + add; r.orig = toPi(it.price) + add; return r;
  }
  function priced() { return state.cart.map(priceLine); }
  function totals() {
    var sub = 0, dis = 0, bad = 0, count = 0;
    priced().forEach(function (p) {
      count += p.l.q;
      if (!p.ok) { bad++; return; }
      sub += p.orig * p.l.q; dis += (p.orig - p.unit) * p.l.q;
    });
    return { sub: sub, dis: dis, net: sub - dis, bad: bad, count: count };
  }
  function deliveryFee(net, method) {
    var d = C.delivery || {};
    if (method !== 'delivery') return 0;
    if (d.fee == null) return null;
    if (d.freeAbove != null && net >= toPi(d.freeAbove)) return 0;
    return toPi(d.fee);
  }
  function addToCart(type, id, qty, a, note) {
    var probe = priceLine({ type: type, id: id, a: a || [], q: 1, n: '' });
    if (!probe.ok) { toast(t('out'), 'error'); return false; }
    var l = sanLine({ type: type, id: id, q: qty, a: a || [], n: note || '' });
    var ex = state.cart.filter(function (x) { return x.k === l.k; })[0];
    if (ex) ex.q = clampQ(ex.q + l.q); else state.cart.push(l);
    saveCart(); updateCartUI(true); toast(t('added'), 'success'); return true;
  }
  function lineOp(k, op) {
    var l = state.cart.filter(function (x) { return x.k === k; })[0]; if (!l) return;
    if (op === 'inc') l.q = clampQ(l.q + 1);
    else if (op === 'dec') { if (l.q <= 1) state.cart = state.cart.filter(function (x) { return x.k !== k; }); else l.q -= 1; }
    else if (op === 'rm') { state.cart = state.cart.filter(function (x) { return x.k !== k; }); toast(t('removed'), 'info'); }
    saveCart(); updateCartUI(false);
  }

  /* ---------------- أيقونات ---------------- */
  var P = {
    menu: '<path d="M4 7h16M4 12h16M4 17h10"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', bag: '<path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 016 0v2"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>',
    wa: '<path d="M3 21l1.6-4.8A8.5 8.5 0 1112 20.5a8.4 8.4 0 01-4.1-1.1L3 21z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-.8.8a4 4 0 01-1.9-1.9l.8-.8-1-2L9 9.5z"/>',
    pin: '<path d="M12 21s7-6.2 7-11.5A7 7 0 005 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    up: '<path d="M12 19V5M6 11l6-6 6 6"/>', plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>', trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', alert: '<path d="M12 4l9 16H3L12 4z"/><path d="M12 10v4M12 17.5v.01"/>', search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
    share: '<path d="M4 12v7h16v-7M12 3v12M7 8l5-5 5 5"/>'
  };
  function ic(n, s) { s = s || 22; return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + P[n] + '</svg>'; }
  function arch(cls) {
    return '<svg class="' + (cls || '') + '" viewBox="0 0 28 34" fill="none" aria-hidden="true" focusable="false"><path class="arch-s" d="M3 33V14C3 7.4 7.9 2 14 2s11 5.4 11 12v19" pathLength="120" stroke="#c8963e" stroke-width="2" stroke-linecap="round"/><path d="M9 33V16c0-3.3 2.2-6 5-6s5 2.7 5 6v17" stroke="#e8cb8f" stroke-opacity=".55" stroke-width="1.5" stroke-linecap="round"/></svg>';
  }
  function mark(lg) { return '<span class="mark' + (lg ? ' mark--lg' : '') + '">' + arch() + '<b>' + esc(L(C.name)) + '</b></span>'; }

  /* ---------------- تنبيهات / طبقات ---------------- */
  function toast(msg, tone) {
    var box = $('#toasts'), el = document.createElement('div');
    el.className = 'toast toast--' + (tone || 'success'); el.setAttribute('role', 'status');
    el.innerHTML = ic(tone === 'error' ? 'alert' : 'check', 20) + '<span>' + esc(msg) + '</span>';
    box.appendChild(el);
    while (box.children.length > 2) box.removeChild(box.firstChild);
    setTimeout(function () { el.setAttribute('data-l', ''); setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 200); }, 3400);
  }
  var LAY = { nav: '#navDrawer', cart: '#cartDrawer', modal: '#modal', confirm: '#confirm' }, stack = [], openers = {};
  var FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
  function syncLayers() {
    $('#overlay').setAttribute('data-o', stack.length ? 'true' : 'false');
    document.body.setAttribute('data-cart', stack.indexOf('cart') >= 0 ? 'true' : 'false');
    var root = document.documentElement;
    if (stack.length) { var sb = window.innerWidth - root.clientWidth; root.style.overflow = 'hidden'; if (sb > 0) root.style.paddingInlineEnd = sb + 'px'; }
    else { root.style.overflow = ''; root.style.paddingInlineEnd = ''; }
  }
  function openLayer(name, opener) {
    if (stack.indexOf(name) >= 0) return;
    var el = $(LAY[name]); openers[name] = opener || document.activeElement; stack.push(name);
    el.inert = false; el.setAttribute('data-o', 'true'); syncLayers();
    requestAnimationFrame(function () { var f = $('[data-af]', el) || $(FOCUSABLE, el); if (f) f.focus(); });
  }
  function closeLayer(name) {
    var i = stack.indexOf(name); if (i < 0) return;
    var el = $(LAY[name]); stack.splice(i, 1); el.setAttribute('data-o', 'false'); el.inert = true; syncLayers();
    var op = openers[name]; if (op && document.contains(op) && op.focus) op.focus();
  }
  function closeAllLayers() { stack.slice().forEach(closeLayer); }

  /* ---------------- عناصر مشتركة ---------------- */
  function hoursHtml() { return t('hours_from_to', { a: '<bdi class="ltr">' + esc(C.hours.from) + '</bdi>', b: '<bdi class="ltr">' + esc(C.hours.to) + '</bdi>' }); }
  function ph() { return '<div class="ph">' + arch('') + '<span>' + t('photo_soon') + '</span></div>'; }
  function media(it) { return it.image ? '<img class="mi" src="' + esc(it.image) + '" alt="' + esc(L(it.name)) + '" loading="lazy" width="400" height="440">' : ph(); }
  function priceHtml(unit, orig) { return '<span class="price">' + fmt(unit) + (orig > unit ? '<s>' + fmt(orig) + '</s>' : '') + '</span>'; }
  function card(it, i) {
    var unit = itemUnit(it), orig = toPi(it.price), has = unit < orig, out = !it.available, hasOpts = it.addOns && it.addOns.length;
    var tags = (it.bestSeller ? '<span class="tag">' + t('best') + '</span>' : '') + (it.isNew ? '<span class="tag tag--new">' + t('is_new') + '</span>' : '') +
      (has ? '<span class="tag tag--off">' + t('save_pct', { p: Math.round((orig - unit) / orig * 100) }) + '</span>' : '') + (D.isSample ? '<span class="tag tag--sample">' + t('sample_tag') + '</span>' : '');
    return '<article class="card rv' + (out ? ' out' : '') + '" data-act="open-item" data-id="' + esc(it.id) + '" style="--i:' + (i % 9) + '">' +
      '<div class="card__media">' + media(it) + '<div class="tags">' + tags + '</div></div>' +
      '<div class="card__body"><h3><button class="lnk" data-act="open-item" data-id="' + esc(it.id) + '">' + esc(L(it.name)) + '</button></h3><p class="d">' + esc(L(it.desc)) + '</p>' +
      '<div class="card__foot">' + priceHtml(unit, orig) +
      (out ? '<span class="out-t">' + t('out') + '</span>' : '<button class="btn btn--gold btn--sm" data-act="' + (hasOpts ? 'open-item' : 'add') + '" data-id="' + esc(it.id) + '" aria-label="' + esc((hasOpts ? t('choose') : t('add')) + ': ' + L(it.name)) + '">' + (hasOpts ? t('choose') : t('add')) + '</button>') +
      '</div></div></article>';
  }
  function offerCard(o, i) {
    var p = pct(o), names = o.items.map(function (x) { var it = findItem(x.id); return it ? esc(L(it.name)) + (x.q > 1 ? ' ×' + numFmt(x.q) : '') : ''; }).filter(Boolean);
    return '<article class="offer rv" style="--i:' + (i % 9) + '">' + (p ? '<span class="off-badge">' + t('save_pct', { p: p }) + '</span>' : '') +
      '<h3>' + esc(L(o.name)) + '</h3><p class="d">' + esc(L(o.desc)) + '</p>' +
      (names.length ? '<div><b class="exp">' + t('offer_includes') + '</b><ul>' + names.map(function (n) { return '<li>' + n + '</li>'; }).join('') + '</ul></div>' : '') +
      '<div class="offer__foot">' + priceHtml(toPi(o.price), toPi(o.originalPrice)) + '<button class="btn btn--gold btn--sm" data-act="add-offer" data-id="' + esc(o.id) + '">' + t('add_offer') + '</button></div>' +
      (o.endDate ? '<span class="exp">' + t('offer_until', { d: new Date(o.endDate + 'T12:00:00').toLocaleDateString(state.lang === 'ar' ? 'ar-EG' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) }) + '</span>' : '') +
      (D.isSample ? '<span class="exp">' + t('sample_tag') + '</span>' : '') + '</article>';
  }
  function sec(title, inner, link) {
    return '<section class="sec wrap"><div class="sec__head rv"><h2>' + title + '</h2>' + (link || '') + '</div>' + inner + '</section>';
  }
  function whyHtml() {
    return '<div class="why">' + [1, 2, 3].map(function (n) { return '<div class="rv" style="--i:' + (n - 1) + '"><b>' + numFmt(n).padStart(2, state.lang === 'ar' ? '٠' : '0') + '</b><h3>' + t('why' + n + 't') + '</h3><p>' + t('why' + n + 'd') + '</p></div>'; }).join('') + '</div>';
  }
  function contactCards() {
    var h = '<div class="contact">';
    h += '<a class="ci rv" href="tel:+' + C.phoneIntl + '">' + ic('phone', 26) + '<span><small>' + t('call') + '</small><strong class="ltr">' + esc(C.phoneDisplay) + '</strong></span></a>';
    h += '<a class="ci rv" style="--i:1" href="https://wa.me/' + C.phoneIntl + '" target="_blank" rel="noopener noreferrer">' + ic('wa', 26) + '<span><small>' + t('whatsapp') + '</small><strong class="ltr">' + esc(C.phoneDisplay) + '</strong></span></a>';
    h += '<a class="ci rv" style="--i:2" href="' + esc(C.mapsUrl) + '" target="_blank" rel="noopener noreferrer">' + ic('pin', 26) + '<span><small>' + t('maps') + '</small><strong>' + esc(L(C.name)) + '</strong></span></a>';
    h += '<div class="ci rv" style="--i:3">' + ic('clock', 26) + '<span><small>' + t('hours_l') + '</small><strong>' + hoursHtml() + '</strong>' + (C.hours.confirmed ? '' : '<small>' + t('hours_unconf') + '</small>') + '</span></div>';
    if (C.address) h += '<div class="ci rv" style="--i:4">' + ic('pin', 26) + '<span><small>' + t('address') + '</small><strong>' + esc(L(C.address)) + '</strong></span></div>';
    Object.keys(C.social || {}).forEach(function (k) { if (C.social[k]) h += '<a class="ci rv" href="' + esc(C.social[k]) + '" target="_blank" rel="noopener noreferrer">' + ic('share', 26) + '<span><small>' + t('social') + '</small><strong>' + esc(k) + '</strong></span></a>'; });
    return h + '</div>';
  }
  function aboutText(key) { var v = C.about && C.about[key]; return v ? '<p>' + esc(L(v)) + '</p>' : '<p class="note">' + t('about_pending') + '</p>'; }

  /* ---------------- الصفحات ---------------- */
  function viewHome() {
    var cats = '<div class="cats">' + D.categories.map(function (c, i) {
      var n = D.items.filter(function (x) { return x.cat === c.id; }).length;
      return '<button class="cat rv" style="--i:' + i + '" data-act="cat" data-id="' + esc(c.id) + '"><h3>' + esc(L(c.name)) + '</h3><span>' + t('items_n', { n: numFmt(n) }) + '</span></button>';
    }).join('') + '</div>';
    var best = D.items.filter(function (i) { return i.bestSeller; }).slice(0, 4), offs = liveOffers().slice(0, 3);
    return '<section class="hero"><div class="hero__glow" aria-hidden="true"></div>' + arch('hero__arch') +
      '<div class="wrap hero__in"><span class="up">' + arch('') + '</span><h1 class="up">' + esc(L(C.name)) + '</h1><p class="up">' + t('tagline') + '</p>' +
      '<div class="hero__cta up"><a class="btn btn--gold btn--lg" href="#/menu">' + t('order_now') + '</a><a class="btn btn--light btn--lg" href="#/menu">' + t('view_menu') + '</a></div>' +
      '<span class="hero__hours up">' + ic('clock', 18) + hoursHtml() + '</span></div></section>' +
      sec(t('sec_cats'), cats) +
      (best.length ? sec(t('sec_best'), '<div class="grid grid--4">' + best.map(card).join('') + '</div>', '<a href="#/menu">' + t('view_all') + '</a>') : '') +
      (offs.length ? sec(t('sec_offers'), '<div class="grid">' + offs.map(offerCard).join('') + '</div>', '<a href="#/offers">' + t('view_all') + '</a>') : '') +
      sec(t('sec_about'), '<div class="about-box"><div class="rv">' + aboutText('story') + '<p style="margin-block-start:1rem"><a class="btn btn--line btn--sm" href="#/about">' + t('more_about') + '</a></p></div><div class="arch-pane rv">' + arch('') + '</div></div>') +
      sec(t('sec_why'), whyHtml()) + sec(t('sec_loc'), contactCards());
  }
  function viewMenu() {
    var m = state.menu;
    var pills = '<button class="pill" data-act="cat" data-id="all" aria-pressed="' + (m.cat === 'all') + '">' + t('all') + '</button>' +
      D.categories.map(function (c) { return '<button class="pill" data-act="cat" data-id="' + esc(c.id) + '" aria-pressed="' + (m.cat === c.id) + '">' + esc(L(c.name)) + '</button>'; }).join('') +
      '<button class="pill" data-act="f-best" aria-pressed="' + m.best + '">' + t('f_best') + '</button><button class="pill" data-act="f-new" aria-pressed="' + m.isNew + '">' + t('f_new') + '</button>';
    return '<div class="wrap page-h"><h1>' + t('menu_title') + '</h1></div><div class="catbar"><div class="wrap"><div class="pills" id="pills" role="group" aria-label="' + t('sec_cats') + '">' + pills + '</div></div></div>' +
      '<div class="wrap"><div class="tools"><div class="field"><label class="sr" for="q">' + t('search_l') + '</label>' + ic('search', 22) + '<input id="q" type="search" autocomplete="off" placeholder="' + esc(t('search_ph')) + '" value="' + esc(m.q) + '"></div>' +
      '<label class="sr" for="sort">' + t('sort_l') + '</label><select id="sort" class="inp"><option value="def">' + t('sort_def') + '</option><option value="asc">' + t('sort_asc') + '</option><option value="desc">' + t('sort_desc') + '</option></select></div>' +
      '<div id="menuGrid" aria-live="polite"></div></div>';
  }
  function norm(s) { return String(s || '').toLowerCase().replace(/[\u064B-\u065F\u0670]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/\s+/g, ' ').trim(); }
  function menuList() {
    var m = state.menu, q = norm(m.q);
    var list = D.items.filter(function (i) {
      if (m.cat !== 'all' && i.cat !== m.cat) return false;
      if (m.best && !i.bestSeller) return false;
      if (m.isNew && !i.isNew) return false;
      if (q && (norm(i.name.ar + ' ' + i.name.en + ' ' + (i.desc ? i.desc.ar + ' ' + i.desc.en : ''))).indexOf(q) < 0) return false;
      return true;
    });
    if (m.sort === 'asc') list.sort(function (a, b) { return itemUnit(a) - itemUnit(b); });
    if (m.sort === 'desc') list.sort(function (a, b) { return itemUnit(b) - itemUnit(a); });
    return list;
  }
  function updateMenuGrid() {
    var box = $('#menuGrid'); if (!box) return;
    var list = menuList(), shown = list.slice(0, state.menu.shown);
    $$('#pills .pill').forEach(function (p) {
      var a = p.dataset.act, on = a === 'cat' ? p.dataset.id === state.menu.cat : a === 'f-best' ? state.menu.best : state.menu.isNew;
      p.setAttribute('aria-pressed', on);
    });
    if (!list.length) { box.innerHTML = '<div class="empty">' + arch('') + '<h3>' + t('no_results') + '</h3><p>' + t('no_results_d') + '</p><button class="btn btn--line" data-act="reset">' + t('reset') + '</button></div>'; return; }
    box.innerHTML = '<div class="grid">' + shown.map(card).join('') + '</div>' + (list.length > shown.length ? '<div class="more"><button class="btn btn--line btn--lg" data-act="more">' + t('load_more') + '</button></div>' : '');
    observeReveal(box);
  }
  function viewOffers() {
    var offs = liveOffers();
    return '<div class="wrap page-h"><h1>' + t('offers_title') + '</h1></div><div class="wrap">' +
      (offs.length ? '<div class="grid">' + offs.map(offerCard).join('') + '</div>' : '<div class="empty">' + arch('') + '<h3>' + t('offers_none') + '</h3><p>' + t('offers_none_d') + '</p><a class="btn btn--gold" href="#/menu">' + t('view_menu') + '</a></div>') + '</div>';
  }
  function viewAbout() {
    return '<div class="wrap page-h"><h1>' + t('nav_about') + '</h1></div><div class="wrap"><div class="about-box"><div style="display:flex;flex-direction:column;gap:1rem">' +
      ['story', 'vision', 'mission'].map(function (k, i) { return '<div class="block rv" style="--i:' + i + '"><h3>' + t('about_' + k) + '</h3>' + aboutText(k) + '</div>'; }).join('') +
      '</div><div class="arch-pane rv">' + arch('') + '</div></div></div>' + sec(t('sec_why'), whyHtml());
  }
  function viewContact() { return '<div class="wrap page-h"><h1>' + t('contact_title') + '</h1></div><div class="wrap">' + contactCards() + '</div>'; }
  function viewNotFound() { return '<div class="wrap"><div class="empty">' + arch('') + '<h3>' + t('nf_t') + '</h3><p>' + t('nf_d') + '</p><a class="btn btn--gold" href="#/">' + t('home') + '</a></div></div>'; }

  /* ---------------- إتمام الطلب + واتساب ---------------- */
  function normPhone(s) {
    s = String(s || '').replace(/[٠-٩]/g, function (d) { return d.charCodeAt(0) - 1632; }).replace(/[۰-۹]/g, function (d) { return d.charCodeAt(0) - 1776; }).replace(/[\s\-().]/g, '');
    if (s.indexOf('+20') === 0) s = '0' + s.slice(3); else if (s.indexOf('0020') === 0) s = '0' + s.slice(4); else if (/^20\d{10}$/.test(s)) s = '0' + s.slice(2);
    return s;
  }
  function validPhone(s) { return /^01[0125]\d{8}$/.test(s); }
  function coTotals() {
    var tt = totals(), fee = deliveryFee(tt.net, state.co.method);
    return { tt: tt, fee: fee, total: tt.net + (fee || 0) };
  }
  function summaryHtml() {
    var P2 = priced(), c = coTotals();
    var rows = P2.map(function (p) {
      return '<li class="line' + (p.ok ? '' : ' line--bad') + '" style="grid-template-areas:\'i t\'"><div class="line__i"><strong>' + esc(L(p.name)) + ' <small style="display:inline">×' + numFmt(p.l.q) + '</small></strong>' +
        (p.opts.length ? '<small>' + p.opts.map(function (o) { return esc(L(o)); }).join('، ') + '</small>' : '') + (p.l.n ? '<small>' + esc(p.l.n) + '</small>' : '') +
        (p.ok ? '<small>' + fmt(p.unit) + '</small>' : '<span class="bad-t">' + t('unavail_line') + '</span>') + '</div>' +
        (p.ok ? '<span class="line__t">' + fmt(p.unit * p.l.q) + '</span>' : '<button class="icon-btn" style="grid-area:t" data-act="rm" data-k="' + esc(p.l.k) + '" aria-label="' + t('remove') + '">' + ic('trash', 18) + '</button>') + '</li>';
    }).join('');
    var feeTxt = state.co.method !== 'delivery' ? '' : c.fee === null ? t('delivery_tbd') : c.fee === 0 ? t('free') : fmt(c.fee);
    return '<ul class="lines">' + rows + '</ul><div class="sum" style="margin-block-start:1rem"><div><span>' + t('subtotal') + '</span><span>' + fmt(c.tt.sub) + '</span></div>' +
      (c.tt.dis > 0 ? '<div class="dis"><span>' + t('discount') + '</span><span>− ' + fmt(c.tt.dis) + '</span></div>' : '') +
      (state.co.method === 'delivery' ? '<div><span>' + t('delivery') + '</span><span>' + feeTxt + '</span></div>' : '') +
      '<div class="tot"><span>' + t('total') + '</span><b>' + fmt(c.total) + '</b></div></div>' +
      (state.co.method === 'delivery' && c.fee === null ? '<p class="alert alert--info" style="margin-block-start:1rem">' + t('delivery_fee_note') + '</p>' : '');
  }
  function fld(id, label, input, hint) { return '<div class="f"><label for="' + id + '">' + label + '</label>' + input + (hint ? '<small>' + hint + '</small>' : '') + '<div class="err" data-err="' + id + '" role="alert"></div></div>'; }
  function viewCheckout() {
    if (!state.cart.length) return '<div class="wrap"><div class="empty">' + arch('') + '<h3>' + t('cart_empty') + '</h3><p>' + t('e_cart_empty') + '</p><a class="btn btn--gold" href="#/menu">' + t('view_menu') + '</a></div></div>';
    var co = state.co, del = co.method === 'delivery';
    return '<div class="wrap page-h"><h1>' + t('co_title') + '</h1></div><div class="wrap"><div class="co"><form class="panel" id="coForm" novalidate>' +
      '<h2>' + t('co_info') + '</h2><div id="coGen"></div>' +
      fld('name', t('co_name'), '<input class="inp" id="name" data-f="name" autocomplete="name" maxlength="60" value="' + esc(co.name) + '">') +
      fld('phone', t('co_phone'), '<input class="inp" id="phone" data-f="phone" type="tel" inputmode="tel" autocomplete="tel" dir="ltr" style="text-align:start" placeholder="' + esc(t('co_phone_h')) + '" value="' + esc(co.phone) + '">') +
      '<fieldset class="f"><legend>' + t('co_method') + '</legend><div class="seg"><label><input type="radio" name="method" value="delivery"' + (del ? ' checked' : '') + '><span>' + t('delivery_m') + '</span></label><label><input type="radio" name="method" value="pickup"' + (del ? '' : ' checked') + '><span>' + t('pickup_m') + '</span></label></div></fieldset>' +
      (del ? fld('area', t('co_area'), '<input class="inp" id="area" data-f="area" maxlength="80" value="' + esc(co.area) + '">') + fld('addr', t('co_addr'), '<input class="inp" id="addr" data-f="addr" autocomplete="street-address" maxlength="160" value="' + esc(co.addr) + '">') + fld('addrN', t('co_addr_n'), '<input class="inp" id="addrN" data-f="addrN" maxlength="160" value="' + esc(co.addrN) + '">')
           : fld('time', t('co_time'), '<input class="inp" id="time" data-f="time" type="time" value="' + esc(co.time) + '">')) +
      fld('notes', t('co_notes'), '<textarea class="inp" id="notes" data-f="notes" maxlength="300">' + esc(co.notes) + '</textarea>') +
      '<p class="alert alert--info">' + t('co_wa_note') + '</p><button type="submit" class="btn btn--wa btn--lg btn--block" data-act="confirm-order">' + ic('wa', 22) + t('co_confirm') + '</button></form>' +
      '<aside class="panel co__sum"><h2>' + t('co_summary') + '</h2><div id="coSum">' + summaryHtml() + '</div></aside></div></div>';
  }
  function validateCo() {
    var co = state.co, e = {}, g = [], tt = totals();
    if ((co.name || '').trim().length < 2) e.name = t('e_name');
    if (!validPhone(normPhone(co.phone))) e.phone = t('e_phone');
    if (co.method === 'delivery') { if (!co.area.trim()) e.area = t('e_req'); if (!co.addr.trim()) e.addr = t('e_req'); }
    else if (!co.time) e.time = t('e_req');
    if (!state.cart.length) g.push(t('e_cart_empty'));
    if (tt.bad) g.push(t('e_bad_lines'));
    var d = C.delivery || {};
    if (co.method === 'delivery' && d.minOrder != null && tt.net < toPi(d.minOrder)) g.push(t('e_min', { a: fmt(toPi(d.minOrder)) }));
    return { e: e, g: g };
  }
  function showErrors(r) {
    $$('[data-err]').forEach(function (n) { n.textContent = r.e[n.dataset.err] || ''; var i = $('#' + n.dataset.err); if (i) i.setAttribute('aria-invalid', r.e[n.dataset.err] ? 'true' : 'false'); });
    var gen = $('#coGen'); if (gen) gen.innerHTML = r.g.map(function (m) { return '<p class="alert alert--bad" role="alert">' + esc(m) + '</p>'; }).join('');
    var first = Object.keys(r.e)[0]; var f = first && $('#' + first); if (f) f.focus(); else if (r.g.length && gen) gen.scrollIntoView({ block: 'center' });
  }
  /* رسالة الطلب بالعربية — تُبنى من أسعار القائمة الحالية وليس من أي قيمة مخزّنة */
  function waMoney(pi) { return (pi / 100).toFixed(pi % 100 ? 2 : 0) + ' ج.م'; }
  function buildMessage() {
    var co = state.co, c = coTotals(), del = co.method === 'delivery', ln = [];
    ln.push('*طلب جديد — ' + C.name.ar + '*', '----------------------', 'الاسم: ' + co.name.trim(), 'الهاتف: ' + normPhone(co.phone), 'طريقة الاستلام: ' + (del ? 'توصيل' : 'استلام من المطعم'));
    if (del) { ln.push('المنطقة: ' + co.area.trim(), 'العنوان: ' + co.addr.trim()); if (co.addrN.trim()) ln.push('تفاصيل العنوان: ' + co.addrN.trim()); }
    else ln.push('وقت الوصول المتوقع: ' + co.time);
    ln.push('----------------------', '*الأصناف:*');
    priced().forEach(function (p, i) {
      ln.push((i + 1) + ') ' + p.name.ar + (p.l.type === 'offer' ? ' (عرض)' : '') + ' × ' + p.l.q + ' — ' + waMoney(p.unit * p.l.q));
      if (p.l.type === 'offer') { var o = findOffer(p.l.id); if (o) ln.push('   يشمل: ' + o.items.map(function (x) { var it = findItem(x.id); return it ? it.name.ar + (x.q > 1 ? ' ×' + x.q : '') : ''; }).filter(Boolean).join('، ')); }
      if (p.opts.length) ln.push('   إضافات: ' + p.opts.map(function (o) { return o.ar; }).join('، '));
      if (p.l.n) ln.push('   ملاحظة: ' + p.l.n);
    });
    ln.push('----------------------', 'المجموع الفرعي: ' + waMoney(c.tt.sub));
    if (c.tt.dis > 0) ln.push('الخصم: − ' + waMoney(c.tt.dis));
    if (del) ln.push('رسوم التوصيل: ' + (c.fee === null ? 'تُحدَّد عند التأكيد' : c.fee === 0 ? 'مجاني' : waMoney(c.fee)));
    ln.push('*الإجمالي: ' + waMoney(c.total) + '*' + (del && c.fee === null ? ' (بدون رسوم التوصيل)' : ''));
    if (co.notes.trim()) ln.push('----------------------', 'ملاحظات: ' + co.notes.trim());
    return ln.join('\n');
  }
  function viewDone() {
    if (!state.lastWa) return '<div class="wrap">' + '<div class="empty">' + arch('') + '<h3>' + t('cart_empty') + '</h3><a class="btn btn--gold" href="#/menu">' + t('view_menu') + '</a></div></div>';
    return '<div class="wrap done">' + arch('') + '<h1>' + t('done_title') + '</h1><p class="alert alert--info">' + t('done_d') + '</p><div class="stack">' +
      '<a class="btn btn--wa btn--lg" href="' + esc(state.lastWa) + '" target="_blank" rel="noopener noreferrer">' + ic('wa', 22) + t('done_again') + '</a>' +
      '<button class="btn btn--gold" data-act="finish">' + t('done_finish') + '</button><a class="btn btn--line" href="#/menu">' + t('done_back') + '</a></div><p class="sec__sub">' + t('done_keep') + '</p></div>';
  }

  /* ---------------- الهيكل: هيدر / فوتر / سلة / نافذة الصنف ---------------- */
  var NAV = [['', 'nav_home'], ['menu', 'nav_menu'], ['offers', 'nav_offers'], ['about', 'nav_about'], ['contact', 'nav_contact']];
  function curRoute() { return location.hash.replace(/^#\/?/, '').split('?')[0].replace(/\/+$/, ''); }
  function navLinks(close) {
    var r = curRoute();
    return NAV.map(function (n) { return '<li><a href="#/' + n[0] + '"' + (r === n[0] ? ' aria-current="page"' : '') + (close ? ' data-act="close-nav"' : '') + '>' + t(n[1]) + '</a></li>'; }).join('');
  }
  function langBtn(cls) { return '<button class="lang-btn ' + cls + '" data-act="lang" lang="' + (state.lang === 'ar' ? 'en' : 'ar') + '" aria-label="' + esc(t('lang_label')) + '">' + ic('globe', 18) + '<span>' + t('lang_btn') + '</span></button>'; }
  function renderShell() {
    var de = document.documentElement; de.lang = state.lang === 'ar' ? 'ar-EG' : 'en'; de.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    $('#skip').textContent = t('skip');
    $('#sample').innerHTML = D.isSample ? '<div class="sample-bar" role="note">' + t('sample_bar') + '</div>' : '';
    $('#hdr').innerHTML = '<div class="wrap hdr__in"><button class="icon-btn burger" data-act="nav-open" aria-label="' + t('open_menu') + '" aria-controls="navDrawer">' + ic('menu', 26) + '</button>' +
      '<a class="hdr__brand" href="#/" aria-label="' + esc(C.name.ar + ' / ' + C.name.en) + '">' + mark() + '</a><nav class="hdr__nav" aria-label="' + t('nav_main') + '"><ul class="nav">' + navLinks() + '</ul></nav>' +
      '<div class="hdr__act">' + langBtn('hdr__lang') + '<button class="cart-btn" data-act="cart-open" aria-haspopup="dialog" id="cartBtn">' + ic('bag', 24) + '<span class="badge" id="badge" aria-hidden="true" data-n="0">0</span></button>' +
      '<a class="btn btn--gold hdr__cta" href="#/menu">' + t('order_now') + '</a></div></div>';
    $('#navDrawer').setAttribute('aria-label', t('nav_main'));
    $('#navDrawer').innerHTML = '<div class="drawer__head">' + mark() + '<button class="icon-btn" data-act="close-nav" data-af aria-label="' + t('close') + '">' + ic('x') + '</button></div>' +
      '<nav class="drawer__body mnav" aria-label="' + t('nav_main') + '">' + NAV.map(function (n) { return '<a href="#/' + n[0] + '" data-act="close-nav"' + (curRoute() === n[0] ? ' aria-current="page"' : '') + '>' + t(n[1]) + '</a>'; }).join('') + '</nav>' +
      '<div class="drawer__foot"><a class="btn btn--gold btn--lg btn--block" href="#/menu" data-act="close-nav">' + t('order_now') + '</a>' + langBtn('') + '</div>';
    var year = new Date().getFullYear(), soc = Object.keys(C.social || {}).filter(function (k) { return C.social[k]; });
    $('#ftr').innerHTML = '<div class="wrap ftr__g"><div><a href="#/" aria-label="' + esc(C.name.ar) + '">' + mark(true) + '</a><p class="s">' + t('tagline') + '</p></div>' +
      '<nav aria-labelledby="fp"><h2 id="fp">' + t('nav_main') + '</h2><ul>' + NAV.map(function (n) { return '<li><a href="#/' + n[0] + '">' + t(n[1]) + '</a></li>'; }).join('') + '</ul></nav>' +
      '<div><h2>' + t('contact_title') + '</h2><ul><li><a href="tel:+' + C.phoneIntl + '">' + ic('phone', 18) + '<span>' + t('call') + ': <bdi class="ltr">' + esc(C.phoneDisplay) + '</bdi></span></a></li>' +
      '<li><a href="https://wa.me/' + C.phoneIntl + '" target="_blank" rel="noopener noreferrer">' + ic('wa', 18) + '<span>' + t('whatsapp') + ': <bdi class="ltr">' + esc(C.phoneDisplay) + '</bdi></span></a></li>' +
      '<li><a href="' + esc(C.mapsUrl) + '" target="_blank" rel="noopener noreferrer">' + ic('pin', 18) + '<span>' + t('maps') + '</span></a></li>' +
      (C.address ? '<li class="ic">' + ic('pin', 18) + '<span>' + esc(L(C.address)) + '</span></li>' : '') +
      soc.map(function (k) { return '<li><a href="' + esc(C.social[k]) + '" target="_blank" rel="noopener noreferrer">' + ic('share', 18) + '<span>' + esc(k) + '</span></a></li>'; }).join('') + '</ul></div>' +
      '<div><h2>' + t('hours_l') + '</h2><p class="ic" style="display:flex;gap:.75rem;align-items:center">' + ic('clock', 18) + '<span>' + hoursHtml() + '</span></p>' + (C.hours.confirmed ? '' : '<small>' + t('hours_unconf') + '</small>') + '</div></div>' +
      '<div class="wrap ftr__b"><p>© ' + year + ' ' + esc(L(C.name)) + '. ' + t('rights') + '.</p></div>';
    var tt = $('#totop'); tt.setAttribute('aria-label', t('to_top')); tt.innerHTML = ic('up', 22);
  }
  function renderCart() {
    var el = $('#cartDrawer'), P2 = priced(), tt = totals();
    el.setAttribute('aria-label', t('cart'));
    var head = '<div class="drawer__head"><h2>' + t('cart') + '</h2><button class="icon-btn" data-act="cart-close" data-af aria-label="' + t('close') + '">' + ic('x') + '</button></div>';
    if (!P2.length) { el.innerHTML = head + '<div class="cart-empty">' + arch('') + '<h3>' + t('cart_empty') + '</h3><p>' + t('cart_empty_d') + '</p><a class="btn btn--gold" href="#/menu" data-act="cart-close">' + t('view_menu') + '</a></div>'; return; }
    var lines = P2.map(function (p) {
      var k = esc(p.l.k), nm = esc(L(p.name));
      return '<li class="line' + (p.ok ? '' : ' line--bad') + '"><div class="line__i"><strong>' + nm + (p.l.type === 'offer' ? ' <small style="display:inline">(' + (state.lang === 'ar' ? 'عرض' : 'offer') + ')</small>' : '') + '</strong>' +
        (p.ok ? '<small>' + fmt(p.unit) + (p.orig > p.unit ? ' <s>' + fmt(p.orig) + '</s>' : '') + '</small>' : '<span class="bad-t">' + t('unavail_line') + '</span>') +
        (p.opts.length ? '<small>' + p.opts.map(function (o) { return esc(L(o)); }).join('، ') + '</small>' : '') + (p.l.n ? '<small>' + esc(p.l.n) + '</small>' : '') + '</div>' +
        '<button class="icon-btn" data-act="rm" data-k="' + k + '" aria-label="' + t('remove') + ': ' + nm + '">' + ic('trash', 18) + '</button>' +
        (p.ok ? '<div class="stepper" role="group" aria-label="' + t('qty') + ': ' + nm + '"><button data-act="dec" data-k="' + k + '" aria-label="' + t('dec') + '">' + ic('minus', 18) + '</button><output>' + numFmt(p.l.q) + '</output><button data-act="inc" data-k="' + k + '" aria-label="' + t('inc') + '">' + ic('plus', 18) + '</button></div><span class="line__t">' + fmt(p.unit * p.l.q) + '</span>' : '') + '</li>';
    }).join('');
    el.innerHTML = head + '<ul class="drawer__body lines">' + lines + '</ul><div class="drawer__foot"><div class="sum"><div><span>' + t('subtotal') + '</span><span>' + fmt(tt.sub) + '</span></div>' +
      (tt.dis > 0 ? '<div class="dis"><span>' + t('discount') + '</span><span>− ' + fmt(tt.dis) + '</span></div>' : '') + '<div class="tot"><span>' + t('total') + '</span><b>' + fmt(tt.net) + '</b></div></div>' +
      '<a class="btn btn--gold btn--lg btn--block" href="#/checkout" data-act="cart-close">' + t('checkout') + '</a><button class="btn btn--danger btn--sm" data-act="clear-ask">' + ic('trash', 18) + t('clear') + '</button></div>';
  }
  function updateCartUI(pop) {
    var n = totals().count, b = $('#badge'); if (b) { b.dataset.n = n; b.textContent = n > 99 ? '99+' : numFmt(n); if (pop && n) { b.setAttribute('data-pop', ''); setTimeout(function () { b.removeAttribute('data-pop'); }, 450); } }
    var cb = $('#cartBtn'); if (cb) cb.setAttribute('aria-label', t('cart_open') + ' — ' + t('cart_count') + ': ' + n);
    renderCart();
    if (curRoute() === 'checkout') { var s = $('#coSum'); if (!state.cart.length || !s) renderView(true); else s.innerHTML = summaryHtml(); }
  }
  function openItem(id, opener) {
    var it = findItem(id); if (!it) return;
    state.modal = { id: id, q: 1, a: [], n: '' };
    var out = !it.available;
    $('#modal').setAttribute('aria-label', L(it.name));
    $('#modalP').innerHTML = '<button class="icon-btn modal__x" data-act="modal-close" data-af aria-label="' + t('close') + '">' + ic('x') + '</button><div class="modal__m">' + media(it) + '</div><div class="modal__b">' +
      '<div><h2>' + esc(L(it.name)) + '</h2><p style="color:var(--muted);margin-block-start:.4rem">' + esc(L(it.desc)) + '</p></div>' + priceHtml(itemUnit(it), toPi(it.price)) +
      (it.addOns && it.addOns.length && !out ? '<fieldset class="f"><legend>' + t('extras') + '</legend><div style="display:flex;flex-direction:column;gap:.5rem;margin-block-start:.4rem">' + it.addOns.map(function (a) { return '<label class="opt"><input type="checkbox" data-addon="' + esc(a.id) + '"><span>' + esc(L(a.name)) + '</span><span>+ ' + fmt(toPi(a.price)) + '</span></label>'; }).join('') + '</div></fieldset>' : '') +
      (out ? '<p class="alert alert--bad">' + t('out') + '</p>' : '<div class="f"><label for="mnote">' + t('note') + '</label><textarea class="inp" id="mnote" maxlength="140" placeholder="' + esc(t('note_ph')) + '"></textarea></div>') +
      '<div class="row"><div class="stepper" role="group" aria-label="' + t('qty') + '"><button data-act="m-dec" aria-label="' + t('dec') + '"' + (out ? ' disabled' : '') + '>' + ic('minus', 18) + '</button><output id="mq">1</output><button data-act="m-inc" aria-label="' + t('inc') + '"' + (out ? ' disabled' : '') + '>' + ic('plus', 18) + '</button></div>' +
      '<button class="btn btn--gold btn--lg" style="flex:1" id="mAdd" data-act="m-add"' + (out ? ' disabled' : '') + '>' + (out ? t('out') : t('add_to_cart')) + '</button></div></div>';
    openLayer('modal', opener); updateModal();
  }
  function updateModal() {
    var m = state.modal; if (!m) return; var it = findItem(m.id); if (!it || !it.available) return;
    var unit = itemUnit(it); m.a.forEach(function (id) { var a = (it.addOns || []).filter(function (x) { return x.id === id; })[0]; if (a) unit += toPi(a.price); });
    var q = $('#mq'); if (q) { q.textContent = numFmt(m.q); q.style.animation = 'none'; void q.offsetWidth; q.style.animation = ''; }
    var b = $('#mAdd'); if (b) b.textContent = t('add_to_cart') + ' — ' + fmt(unit * m.q);
  }

  /* ---------------- التوجيه والعرض ---------------- */
  var VIEWS = { '': viewHome, menu: viewMenu, offers: viewOffers, about: viewAbout, contact: viewContact, checkout: viewCheckout, done: viewDone };
  var TITLES = { '': '', menu: 'nav_menu', offers: 'nav_offers', about: 'nav_about', contact: 'nav_contact', checkout: 'co_title', done: 'done_title' };
  var io = null;
  function observeReveal(root) {
    var els = $$('.rv', root || document); if (!els.length) return;
    if (typeof IntersectionObserver === 'undefined') return;
    if (!io) io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.remove('rv-h'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    els.forEach(function (el) { if (el.getBoundingClientRect().top > window.innerHeight * .95) { el.classList.add('rv-h'); io.observe(el); } });
  }
  function renderView(keep) {
    var r = curRoute(), v = $('#view'), fn = VIEWS[r] || viewNotFound, y = window.scrollY;
    v.innerHTML = fn(); if (!keep) { v.classList.remove('view-in'); void v.offsetWidth; v.classList.add('view-in'); }
    var tk = TITLES[r]; document.title = (VIEWS[r] ? (tk ? t(tk) + ' | ' : '') : t('nf_t') + ' | ') + L(C.name);
    if (r === 'menu') { $('#sort').value = state.menu.sort; updateMenuGrid(); }
    observeReveal(v); if (keep) window.scrollTo(0, y); else { window.scrollTo(0, 0); }
  }
  function renderAll() { renderShell(); updateCartUI(false); renderView(true); }
  function onRoute() { closeAllLayers(); renderShell(); updateCartUI(false); renderView(false); }
  function setLang() { state.lang = state.lang === 'ar' ? 'en' : 'ar'; lsSet(LANG_KEY, state.lang); closeAllLayers(); renderAll(); }

  /* ---------------- الأحداث ---------------- */
  function flash(el) { if (!el) return; el.classList.remove('pulse'); void el.offsetWidth; el.classList.add('pulse'); setTimeout(function () { el.classList.remove('pulse'); }, 450); }
  document.addEventListener('click', function (e) {
    var tgt = e.target;
    if (tgt.id === 'modal') { closeLayer('modal'); return; }
    if (tgt.id === 'confirm') { closeLayer('confirm'); return; }
    if (tgt.id === 'overlay') { var top = stack[stack.length - 1]; if (top) closeLayer(top); return; }
    var el = tgt.closest && tgt.closest('[data-act]'); if (!el) return;
    var act = el.dataset.act, id = el.dataset.id, k = el.dataset.k;
    switch (act) {
      case 'nav-open': openLayer('nav', el); break;
      case 'close-nav': closeLayer('nav'); break;
      case 'cart-open': openLayer('cart', el); break;
      case 'cart-close': closeLayer('cart'); break;
      case 'lang': setLang(); break;
      case 'add': if (addToCart('item', id, 1, [], '')) flash(el); break;
      case 'add-offer': if (addToCart('offer', id, 1)) flash(el); break;
      case 'open-item': openItem(id, el); break;
      case 'modal-close': closeLayer('modal'); break;
      case 'm-inc': if (state.modal) { state.modal.q = clampQ(state.modal.q + 1); updateModal(); } break;
      case 'm-dec': if (state.modal) { state.modal.q = clampQ(state.modal.q - 1); updateModal(); } break;
      case 'm-add': if (state.modal && addToCart('item', state.modal.id, state.modal.q, state.modal.a, state.modal.n)) closeLayer('modal'); break;
      case 'inc': case 'dec': case 'rm': lineOp(k, act); break;
      case 'clear-ask':
        $('#confirmP').innerHTML = '<h2>' + t('clear_t') + '</h2><p>' + t('clear_d') + '</p><div class="confirm__a"><button class="btn btn--line" data-act="confirm-no" data-af>' + t('cancel') + '</button><button class="btn btn--danger" data-act="clear-yes">' + t('yes_clear') + '</button></div>';
        openLayer('confirm', el); break;
      case 'confirm-no': closeLayer('confirm'); break;
      case 'clear-yes': state.cart = []; saveCart(); closeLayer('confirm'); updateCartUI(false); toast(t('cleared'), 'info'); break;
      case 'cat': state.menu.cat = id; state.menu.shown = C.pageSize || 9; if (curRoute() === 'menu') { updateMenuGrid(); var p = $('#pills [aria-pressed=true]'); if (p && p.scrollIntoView) p.scrollIntoView({ inline: 'center', block: 'nearest' }); } else location.hash = '#/menu'; break;
      case 'f-best': state.menu.best = !state.menu.best; state.menu.shown = C.pageSize || 9; updateMenuGrid(); break;
      case 'f-new': state.menu.isNew = !state.menu.isNew; state.menu.shown = C.pageSize || 9; updateMenuGrid(); break;
      case 'more': state.menu.shown += (C.pageSize || 9); updateMenuGrid(); break;
      case 'reset': state.menu = { cat: 'all', q: '', sort: 'def', best: false, isNew: false, shown: C.pageSize || 9 }; renderView(true); break;
      case 'finish': state.cart = []; saveCart(); state.lastWa = null; updateCartUI(false); toast(t('cleared'), 'info'); location.hash = '#/menu'; break;
    }
  });
  document.addEventListener('submit', function (e) {
    if (e.target.id !== 'coForm') return; e.preventDefault();
    var r = validateCo(); showErrors(r);
    if (Object.keys(r.e).length || r.g.length) return;
    var url = 'https://wa.me/' + C.phoneIntl + '?text=' + encodeURIComponent(buildMessage());
    state.lastWa = url;
    var a = document.createElement('a'); a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer'; document.body.appendChild(a); a.click(); a.remove();
    location.hash = '#/done';
  });
  document.addEventListener('input', function (e) {
    var el = e.target;
    if (el.id === 'q') { state.menu.q = el.value; state.menu.shown = C.pageSize || 9; updateMenuGrid(); }
    else if (el.id === 'mnote' && state.modal) state.modal.n = el.value;
    else if (el.dataset && el.dataset.f) { state.co[el.dataset.f] = el.value; var er = $('[data-err="' + el.id + '"]'); if (er) { er.textContent = ''; el.setAttribute('aria-invalid', 'false'); } }
  });
  document.addEventListener('change', function (e) {
    var el = e.target;
    if (el.id === 'sort') { state.menu.sort = el.value; updateMenuGrid(); }
    else if (el.name === 'method') { state.co.method = el.value; renderView(true); var f = $('input[name=method]:checked'); if (f) f.focus(); }
    else if (el.dataset && el.dataset.addon && state.modal) { var i = state.modal.a.indexOf(el.dataset.addon); if (el.checked && i < 0) state.modal.a.push(el.dataset.addon); if (!el.checked && i >= 0) state.modal.a.splice(i, 1); state.modal.a.sort(); updateModal(); }
  });
  document.addEventListener('keydown', function (e) {
    var top = stack[stack.length - 1]; if (!top) return;
    if (e.key === 'Escape') { e.stopPropagation(); closeLayer(top); return; }
    if (e.key !== 'Tab') return;
    var panel = $(LAY[top]), items = $$(FOCUSABLE, panel).filter(function (x) { return x.offsetParent !== null; });
    if (!items.length) return; var first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  /* صورة تعذّر تحميلها → بديل موثوق بدل أيقونة مكسورة */
  document.addEventListener('error', function (e) { var im = e.target; if (im && im.tagName === 'IMG' && im.classList.contains('mi')) im.outerHTML = ph(); }, true);
  $('#totop').addEventListener('click', function () { window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); });
  window.addEventListener('storage', function (e) { if (e.key === CART_KEY) { state.cart = loadCart(); updateCartUI(false); } });

  var raf = 0, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function onScroll() {
    raf = 0; var y = window.scrollY, h = $('#hdr'); if (h) h.dataset.s = y > 8;
    var tt = $('#totop'); tt.dataset.v = y > 700; tt.tabIndex = y > 700 ? 0 : -1;
    if (!reduce && y < 900) { var hero = $('.hero'); if (hero) hero.style.setProperty('--py', (y * .18).toFixed(1) + 'px'); }
  }
  window.addEventListener('scroll', function () { if (!raf) raf = requestAnimationFrame(onScroll); }, { passive: true });
  window.addEventListener('hashchange', onRoute);

  /* ---------------- تشغيل ---------------- */
  state.cart = loadCart();
  onRoute(); onScroll();
})();
