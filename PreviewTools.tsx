'use client';

import { Button } from '@/components/ui/Button';
import type { Locale } from '@/i18n/config';
import { useCart } from '@/providers/CartProvider';
import { useToast } from '@/providers/ToastProvider';

/** TEMPORARY Phase 1 test controls. Removed once the real menu exists (Phase 2). */
export function PreviewTools({ locale }: { locale: Locale }) {
  const toast = useToast();
  const { add, open, clear, count } = useCart();
  const ar = locale === 'ar';

  return (
    <div className="pv-tools">
      <Button
        onClick={() =>
          add({
            itemId: 'test-item',
            name: { ar: 'صنف تجريبي (ليس من قائمتكم)', en: 'Test item (not on your menu)' },
            unitPrice: 1000,
            quantity: 1,
            image: null,
            addOns: [],
            note: '',
          })
        }
      >
        {ar ? 'أضف صنفًا تجريبيًا للسلة' : 'Add a test item to cart'}
      </Button>
      <Button variant="ghost-dark" onClick={open}>{ar ? 'افتح السلة' : 'Open cart'}</Button>
      <Button variant="ghost-dark" onClick={() => toast(ar ? 'هذا إشعار نجاح تجريبي' : 'Sample success toast', 'success')}>
        {ar ? 'إشعار نجاح' : 'Success toast'}
      </Button>
      <Button variant="ghost-dark" onClick={() => toast(ar ? 'هذا إشعار خطأ تجريبي' : 'Sample error toast', 'error')}>
        {ar ? 'إشعار خطأ' : 'Error toast'}
      </Button>
      <Button variant="quiet" onClick={clear} disabled={count === 0}>{ar ? 'تفريغ السلة' : 'Clear cart'}</Button>
    </div>
  );
}
