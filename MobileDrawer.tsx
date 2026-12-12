'use client';

import { useRef } from 'react';
import { CloseIcon } from '@/components/ui/Icon';
import { ButtonLink } from '@/components/ui/Button';
import { Wordmark } from '@/components/ui/Wordmark';
import { NavLinks } from './NavLinks';
import { LanguageSwitch } from './LanguageSwitch';
import { getDictionary } from '@/i18n/dictionaries';
import type { Locale } from '@/i18n/config';
import { useDialogBehavior } from '@/lib/useDialogBehavior';
import { localePath } from '@/lib/paths';

export function MobileDrawer({ locale, open, onClose, id }: { locale: Locale; open: boolean; onClose: () => void; id: string }) {
  const t = getDictionary(locale);
  const ref = useRef<HTMLDivElement>(null);
  useDialogBehavior(open, onClose, ref);

  return (
    <>
      <div className="overlay" data-open={open} onClick={onClose} aria-hidden="true" />
      <div
        id={id}
        ref={ref}
        className="drawer drawer--start drawer--dark"
        data-open={open}
        role="dialog"
        aria-modal="true"
        aria-label={t('nav.main')}
        inert={!open}
      >
        <div className="drawer__head">
          <Wordmark locale={locale} />
          <button type="button" className="icon-btn" onClick={onClose} aria-label={t('nav.closeMenu')} data-autofocus>
            <CloseIcon />
          </button>
        </div>
        <nav aria-label={t('nav.main')} className="drawer__body">
          <NavLinks locale={locale} onNavigate={onClose} className="nav-links--drawer" />
        </nav>
        <div className="drawer__foot">
          <ButtonLink href={localePath(locale, '/menu')} size="lg" className="btn--block" onClick={onClose}>
            {t('cta.orderFood')}
          </ButtonLink>
          <LanguageSwitch locale={locale} className="lang-switch--drawer" />
        </div>
      </div>
    </>
  );
}
