'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { BagIcon, CloseIcon, MinusIcon, PlusIcon, TrashIcon } from '@/components/ui/Icon';
import { ButtonLink } from '@/components/ui/Button';
import { ArchMark } from '@/components/ui/Wordmark';
import { getDictionary } from '@/i18n/dictionaries';
import type { Locale } from '@/i18n/config';
import { formatPrice, lineTotal } from '@/lib/money';
import { localePath } from '@/lib/paths';
import { useDialogBehavior } from '@/lib/useDialogBehavior';
import { useCart } from '@/providers/CartProvider';

/**
 * Phase 1: empty state + live line list with quantity controls & removal.
 * Phase 3 adds: thumbnails, add-on/note display, discounts, delivery fee,
 * clear-cart confirmation and the checkout CTA.
 */
export function CartDrawer({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const { lines, subtotal, isOpen, close, increment, decrement, remove } = useCart();
  const ref = useRef<HTMLDivElement>(null);
  useDialogBehavior(isOpen, close, ref);

  const num = (n: number) => new Intl.NumberFormat(locale === 'ar' ? 'ar-EG' : 'en').format(n);

  return (
    <>
      <div className="overlay" data-open={isOpen} onClick={close} aria-hidden="true" />
      <div
        ref={ref}
        className="drawer drawer--end drawer--light"
        data-open={isOpen}
        role="dialog"
        aria-modal="true"
        aria-label={t('cart.title')}
        inert={!isOpen}
      >
        <div className="drawer__head">
          <h2 className="drawer__title">{t('cart.title')}</h2>
          <button type="button" className="icon-btn" onClick={close} aria-label={t('cart.close')} data-autofocus>
            <CloseIcon />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="cart-empty">
            <div className="cart-empty__art" aria-hidden="true">
              <ArchMark className="cart-empty__arch" />
              <BagIcon size={30} />
            </div>
            <h3>{t('cart.emptyTitle')}</h3>
            <p>{t('cart.emptyBody')}</p>
            <ButtonLink href={localePath(locale, '/menu')} onClick={close}>
              {t('cta.backToMenu')}
            </ButtonLink>
          </div>
        ) : (
          <>
            <ul className="drawer__body cart-lines">
              {lines.map((line) => (
                <li key={line.lineId} className="cart-line">
                  <div className="cart-line__info">
                    <strong className="cart-line__name">{line.name[locale]}</strong>
                    <span className="cart-line__unit">{formatPrice(line.unitPrice, locale)}</span>
                  </div>
                  <div className="stepper" role="group" aria-label={`${t('cart.quantity')}: ${line.name[locale]}`}>
                    <button type="button" onClick={() => decrement(line.lineId)} aria-label={t('cart.decrease')}>
                      <MinusIcon size={18} />
                    </button>
                    <output key={line.quantity} className="stepper__qty">{num(line.quantity)}</output>
                    <button type="button" onClick={() => increment(line.lineId)} aria-label={t('cart.increase')}>
                      <PlusIcon size={18} />
                    </button>
                  </div>
                  <span className="cart-line__total">{formatPrice(lineTotal(line.unitPrice, line.quantity), locale)}</span>
                  <button type="button" className="icon-btn icon-btn--sm" onClick={() => remove(line.lineId)} aria-label={`${t('cart.remove')}: ${line.name[locale]}`}>
                    <TrashIcon size={18} />
                  </button>
                </li>
              ))}
            </ul>
            <div className="drawer__foot drawer__foot--light">
              <div className="cart-subtotal">
                <span>{t('cart.subtotal')}</span>
                <strong>{formatPrice(subtotal, locale)}</strong>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
}
