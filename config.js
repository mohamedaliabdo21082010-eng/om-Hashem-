/* =========================================================
   إعدادات المطعم — عدّل هنا فقط. القيم null تعني "لم تُقدَّم بعد"
   وسيتم إخفاؤها من الموقع بدل اختلاق بيانات.
   ========================================================= */
window.OM_CONFIG = {
  name: { ar: 'ام هاشم', en: 'Om Hashem' },
  phoneDisplay: '01060808085',
  phoneIntl: '201060808085',            // الصيغة الدولية لروابط tel وواتساب
  mapsUrl: 'https://maps.app.goo.gl/yh4nLdw3rUV1nLmG7',

  // مواعيد العمل كما أرسلتها. غيّر confirmed إلى true بعد تأكيد ص/م والأيام.
  hours: { from: '1:00', to: '10:00', confirmed: false },

  address: null,                        // مثال: { ar: 'العنوان هنا', en: 'Address here' }
  social: { facebook: null, instagram: null, tiktok: null },   // ضع الروابط هنا

  // التوصيل: اترك fee = null حتى تحدد الرسوم؛ سيظهر "تُحدَّد عند التأكيد".
  delivery: { enabled: true, fee: null, freeAbove: null, minOrder: null },  // الأرقام بالجنيه

  // نص "من نحن" — لن يعرض الموقع أي قصة غير التي تكتبها هنا
  about: { story: null, vision: null, mission: null },          // مثال: { ar: '...', en: '...' }

  pageSize: 9                           // عدد الأصناف قبل زر "عرض المزيد"
};
