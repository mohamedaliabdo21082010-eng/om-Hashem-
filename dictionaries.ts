import type { Locale } from './config';

/**
 * UI strings only. Business content (menu, offers, about copy) never lives
 * here — it comes from data modules / the database.
 *
 * Copy marked DRAFT is functional interface text awaiting owner approval.
 */
const ar = {
  'nav.home': 'الصفحة الرئيسية',
  'nav.menu': 'قائمة الطعام',
  'nav.offers': 'العروض والخصومات',
  'nav.about': 'من نحن',
  'nav.contact': 'تواصل معنا',
  'nav.main': 'التنقل الرئيسي',
  'nav.openMenu': 'فتح القائمة',
  'nav.closeMenu': 'إغلاق القائمة',
  'nav.skip': 'تخطَّ إلى المحتوى',

  'cta.orderFood': 'اطلب الآن',
  'cta.viewMenu': 'تصفح القائمة',
  'cta.backToMenu': 'تصفح قائمة الطعام',

  'cart.title': 'سلة الطلبات',
  'cart.open': 'فتح السلة',
  'cart.close': 'إغلاق السلة',
  'cart.itemsCount': 'عدد الأصناف في السلة',
  'cart.emptyTitle': 'سلتك فارغة',
  'cart.emptyBody': 'أضف أطباقك المفضلة من القائمة وستظهر هنا.',
  'cart.storageError': 'تعذّر حفظ السلة على هذا الجهاز. ستبقى متاحة حتى تغلق الصفحة.',
  'cart.added': 'تمت الإضافة إلى السلة',
  'cart.removed': 'تمت إزالة الصنف من السلة',
  'cart.subtotal': 'المجموع الفرعي',
  'cart.remove': 'إزالة الصنف',
  'cart.increase': 'زيادة الكمية',
  'cart.decrease': 'تقليل الكمية',
  'cart.quantity': 'الكمية',

  'footer.summary': 'اطلب أطباقك المفضلة من ام هاشم عبر الموقع أو واتساب.', // DRAFT
  'footer.pages': 'الصفحات',
  'footer.contact': 'تواصل معنا',
  'footer.hours': 'مواعيد العمل',
  'footer.hoursUnconfirmed': 'سيتم تأكيد الفترة (ص/م) وأيام العمل قريبًا.',
  'footer.call': 'اتصل بنا',
  'footer.whatsapp': 'واتساب',
  'footer.maps': 'افتح الموقع على الخريطة',
  'footer.rights': 'جميع الحقوق محفوظة',

  'lang.switchTo': 'English',
  'lang.switchLabel': 'Switch language to English',

  'ui.backToTop': 'العودة إلى أعلى الصفحة',
  'ui.close': 'إغلاق',
  'ui.dismiss': 'إخفاء الإشعار',

  'phase.title': 'هذه الصفحة قيد الإنشاء',
  'phase.body': 'تم تجهيز الأساس التقني والتصميمي للموقع، وسيتم بناء هذه الصفحة في مرحلة لاحقة من خطة التنفيذ.',
  'phase.home': 'العودة إلى الرئيسية',

  'notFound.title': 'الصفحة غير موجودة',
  'notFound.body': 'الرابط الذي تبحث عنه غير متاح. يمكنك العودة إلى الصفحة الرئيسية.',
} as const;

const en: Record<keyof typeof ar, string> = {
  'nav.home': 'Home',
  'nav.menu': 'Menu',
  'nav.offers': 'Offers & Discounts',
  'nav.about': 'About Us',
  'nav.contact': 'Contact Us',
  'nav.main': 'Main navigation',
  'nav.openMenu': 'Open menu',
  'nav.closeMenu': 'Close menu',
  'nav.skip': 'Skip to content',

  'cta.orderFood': 'Order now',
  'cta.viewMenu': 'View menu',
  'cta.backToMenu': 'Browse the menu',

  'cart.title': 'Your order',
  'cart.open': 'Open cart',
  'cart.close': 'Close cart',
  'cart.itemsCount': 'Items in cart',
  'cart.emptyTitle': 'Your cart is empty',
  'cart.emptyBody': 'Add your favorite dishes from the menu and they will appear here.',
  'cart.storageError': 'Could not save your cart on this device. It will stay until you close the page.',
  'cart.added': 'Added to cart',
  'cart.removed': 'Item removed from cart',
  'cart.subtotal': 'Subtotal',
  'cart.remove': 'Remove item',
  'cart.increase': 'Increase quantity',
  'cart.decrease': 'Decrease quantity',
  'cart.quantity': 'Quantity',

  'footer.summary': 'Order your favorite dishes from Om Hashem through the website or WhatsApp.', // DRAFT
  'footer.pages': 'Pages',
  'footer.contact': 'Contact',
  'footer.hours': 'Opening hours',
  'footer.hoursUnconfirmed': 'AM/PM and opening days will be confirmed soon.',
  'footer.call': 'Call us',
  'footer.whatsapp': 'WhatsApp',
  'footer.maps': 'Open location on Maps',
  'footer.rights': 'All rights reserved',

  'lang.switchTo': 'العربية',
  'lang.switchLabel': 'التبديل إلى اللغة العربية',

  'ui.backToTop': 'Back to top',
  'ui.close': 'Close',
  'ui.dismiss': 'Dismiss notification',

  'phase.title': 'This page is under construction',
  'phase.body': 'The technical and design foundation is in place. This page is built in a later phase of the delivery plan.',
  'phase.home': 'Back to home',

  'notFound.title': 'Page not found',
  'notFound.body': 'The link you followed is not available. You can head back to the home page.',
};

export type MessageKey = keyof typeof ar;

export const dictionaries: Record<Locale, Record<MessageKey, string>> = { ar, en };

export function getDictionary(locale: Locale) {
  const dict = dictionaries[locale];
  return (key: MessageKey): string => dict[key];
}
export type Translator = ReturnType<typeof getDictionary>;
