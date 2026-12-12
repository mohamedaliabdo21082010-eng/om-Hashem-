/* =========================================================
   قائمة الطعام — الأسعار بالجنيه المصري.
   ⚠ البيانات الحالية "تجريبية" لعرض طريقة عمل الموقع فقط وليست قائمة ام هاشم.
   استبدل الأقسام والأصناف والعروض ببياناتك الحقيقية، ثم اجعل isSample = false
   لإخفاء شريط التنبيه وشارات "عيّنة".
   ========================================================= */
window.OM_DATA = {
  isSample: true,

  categories: [
    { id: 'cat-a', name: { ar: 'قسم عيّنة أ', en: 'Sample category A' } },
    { id: 'cat-b', name: { ar: 'قسم عيّنة ب', en: 'Sample category B' } },
    { id: 'cat-c', name: { ar: 'قسم عيّنة ج', en: 'Sample category C' } }
  ],

  /* الحقول: id (فريد) · cat · name · desc · price · salePrice (اختياري = سعر بعد الخصم)
     available · bestSeller · isNew · image (مسار الصورة أو فارغ) · addOns [{id,name,price}] */
  items: [
    { id: 'i01', cat: 'cat-a', name: { ar: 'صنف عيّنة ١', en: 'Sample item 1' }, desc: { ar: 'وصف تجريبي يُستبدل بوصف الطبق الحقيقي.', en: 'Sample description to be replaced.' }, price: 50, available: true, bestSeller: true, isNew: false, image: '', addOns: [{ id: 'x1', name: { ar: 'إضافة عيّنة', en: 'Sample extra' }, price: 10 }] },
    { id: 'i02', cat: 'cat-a', name: { ar: 'صنف عيّنة ٢', en: 'Sample item 2' }, desc: { ar: 'وصف تجريبي يُستبدل بوصف الطبق الحقيقي.', en: 'Sample description to be replaced.' }, price: 80, salePrice: 65, available: true, bestSeller: true, isNew: false, image: '', addOns: [] },
    { id: 'i03', cat: 'cat-a', name: { ar: 'صنف عيّنة ٣', en: 'Sample item 3' }, desc: { ar: 'وصف تجريبي يُستبدل بوصف الطبق الحقيقي.', en: 'Sample description to be replaced.' }, price: 45, available: true, bestSeller: false, isNew: true, image: '', addOns: [] },
    { id: 'i04', cat: 'cat-a', name: { ar: 'صنف عيّنة ٤', en: 'Sample item 4' }, desc: { ar: 'وصف تجريبي يُستبدل بوصف الطبق الحقيقي.', en: 'Sample description to be replaced.' }, price: 120, available: false, bestSeller: false, isNew: false, image: '', addOns: [] },
    { id: 'i05', cat: 'cat-b', name: { ar: 'صنف عيّنة ٥', en: 'Sample item 5' }, desc: { ar: 'وصف تجريبي يُستبدل بوصف الطبق الحقيقي.', en: 'Sample description to be replaced.' }, price: 95, available: true, bestSeller: true, isNew: false, image: '', addOns: [{ id: 'x1', name: { ar: 'إضافة عيّنة ١', en: 'Sample extra 1' }, price: 15 }, { id: 'x2', name: { ar: 'إضافة عيّنة ٢', en: 'Sample extra 2' }, price: 20 }] },
    { id: 'i06', cat: 'cat-b', name: { ar: 'صنف عيّنة ٦', en: 'Sample item 6' }, desc: { ar: 'وصف تجريبي يُستبدل بوصف الطبق الحقيقي.', en: 'Sample description to be replaced.' }, price: 60, available: true, bestSeller: false, isNew: true, image: '', addOns: [] },
    { id: 'i07', cat: 'cat-b', name: { ar: 'صنف عيّنة ٧', en: 'Sample item 7' }, desc: { ar: 'وصف تجريبي يُستبدل بوصف الطبق الحقيقي.', en: 'Sample description to be replaced.' }, price: 70, available: true, bestSeller: false, isNew: false, image: '', addOns: [] },
    { id: 'i08', cat: 'cat-b', name: { ar: 'صنف عيّنة ٨', en: 'Sample item 8' }, desc: { ar: 'وصف تجريبي يُستبدل بوصف الطبق الحقيقي.', en: 'Sample description to be replaced.' }, price: 110, salePrice: 99, available: true, bestSeller: false, isNew: false, image: '', addOns: [] },
    { id: 'i09', cat: 'cat-b', name: { ar: 'صنف عيّنة ٩', en: 'Sample item 9' }, desc: { ar: 'وصف تجريبي يُستبدل بوصف الطبق الحقيقي.', en: 'Sample description to be replaced.' }, price: 55, available: true, bestSeller: false, isNew: false, image: '', addOns: [] },
    { id: 'i10', cat: 'cat-c', name: { ar: 'صنف عيّنة ١٠', en: 'Sample item 10' }, desc: { ar: 'وصف تجريبي يُستبدل بوصف الطبق الحقيقي.', en: 'Sample description to be replaced.' }, price: 30, available: true, bestSeller: false, isNew: false, image: '', addOns: [] },
    { id: 'i11', cat: 'cat-c', name: { ar: 'صنف عيّنة ١١', en: 'Sample item 11' }, desc: { ar: 'وصف تجريبي يُستبدل بوصف الطبق الحقيقي.', en: 'Sample description to be replaced.' }, price: 35, available: true, bestSeller: true, isNew: true, image: '', addOns: [] },
    { id: 'i12', cat: 'cat-c', name: { ar: 'صنف عيّنة ١٢', en: 'Sample item 12' }, desc: { ar: 'وصف تجريبي يُستبدل بوصف الطبق الحقيقي.', en: 'Sample description to be replaced.' }, price: 25, available: true, bestSeller: false, isNew: false, image: '', addOns: [] },
    { id: 'i13', cat: 'cat-c', name: { ar: 'صنف عيّنة ١٣', en: 'Sample item 13' }, desc: { ar: 'وصف تجريبي يُستبدل بوصف الطبق الحقيقي.', en: 'Sample description to be replaced.' }, price: 40, available: true, bestSeller: false, isNew: false, image: '', addOns: [] },
    { id: 'i14', cat: 'cat-c', name: { ar: 'صنف عيّنة ١٤', en: 'Sample item 14' }, desc: { ar: 'وصف تجريبي يُستبدل بوصف الطبق الحقيقي.', en: 'Sample description to be replaced.' }, price: 20, available: true, bestSeller: false, isNew: false, image: '', addOns: [] }
  ],

  /* العروض: items = الأصناف المشمولة · originalPrice = السعر قبل الخصم · price = سعر العرض
     endDate بصيغة YYYY-MM-DD (اختياري) · active = false لإيقاف العرض */
  offers: [
    { id: 'o01', name: { ar: 'عرض عيّنة ١', en: 'Sample offer 1' }, desc: { ar: 'عرض تجريبي لتوضيح شكل العروض.', en: 'Sample offer to show the layout.' }, items: [{ id: 'i01', q: 1 }, { id: 'i10', q: 1 }], originalPrice: 80, price: 65, endDate: '2027-12-31', active: true },
    { id: 'o02', name: { ar: 'عرض عيّنة ٢', en: 'Sample offer 2' }, desc: { ar: 'عرض تجريبي لتوضيح شكل العروض.', en: 'Sample offer to show the layout.' }, items: [{ id: 'i05', q: 1 }, { id: 'i06', q: 1 }, { id: 'i12', q: 2 }], originalPrice: 205, price: 170, endDate: '2027-12-31', active: true }
  ]
};
