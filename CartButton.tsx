'use client';

import { useEffect, useRef, useState } from 'react';
import { BagIcon } from '@/components/ui/Icon';
import { getDictionary } from '@/i18n/dictionaries';
import type { Locale } from '@/i18n/config';
import { useCart } from '@/providers/CartProvider';

/** Header cart trigger with a live count badge that pops when the count changes. */
export function CartButton({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const { count, open, isOpen } = useCart();
  const [popping, setPopping] = useState(false);
  const prev = useRef(count);

  useEffect(() => {
    if (count !== prev.current && count > 0) {
      setPopping(true);
      const id = window.setTimeout(() => setPopping(false), 420);
      prev.current = count;
      return () => window.clearTimeout(id);
    }
    prev.current = count;
  }, [count]);

  const display = count > 99 ? '99+' : new Intl.NumberFormat(locale === 'ar' ? 'ar-EG' : 'en').format(count);

  return (
    <button
      type="button"
      className="cart-btn"
      onClick={open}
      aria-haspopup="dialog"
      aria-expanded={isOpen}
      aria-label={`${t('cart.open')} — ${t('cart.itemsCount')}: ${count}`}
    >
      <BagIcon size={24} />
      <span className="cart-btn__badge" data-count={count} data-pop={popping || undefined} aria-hidden="true">
        {display}
      </span>
    </button>
  );
}
