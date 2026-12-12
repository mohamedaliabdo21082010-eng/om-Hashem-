'use client';

import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import { MenuIcon } from '@/components/ui/Icon';
import { ButtonLink } from '@/components/ui/Button';
import { Wordmark } from '@/components/ui/Wordmark';
import { CartButton } from '@/components/cart/CartButton';
import { NavLinks } from './NavLinks';
import { LanguageSwitch } from './LanguageSwitch';
import { MobileDrawer } from './MobileDrawer';
import { getDictionary } from '@/i18n/dictionaries';
import type { Locale } from '@/i18n/config';
import { localePath } from '@/lib/paths';

const DRAWER_ID = 'mobile-nav';

export function Header({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  // Sticky header gains depth after the first few pixels of scroll.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 8);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <header className="hdr" data-scrolled={scrolled}>
        <div className="container hdr__inner">
          <button
            type="button"
            className="icon-btn hdr__burger"
            onClick={() => setMenuOpen(true)}
            aria-label={t('nav.openMenu')}
            aria-expanded={menuOpen}
            aria-controls={DRAWER_ID}
          >
            <MenuIcon size={26} />
          </button>

          <Link href={localePath(locale, '')} className="hdr__brand" aria-label="ام هاشم / Om Hashem">
            <Wordmark locale={locale} />
          </Link>

          <nav className="hdr__nav" aria-label={t('nav.main')}>
            <NavLinks locale={locale} />
          </nav>

          <div className="hdr__actions">
            <LanguageSwitch locale={locale} className="hdr__lang" />
            <CartButton locale={locale} />
            <ButtonLink href={localePath(locale, '/menu')} className="hdr__cta">
              {t('cta.orderFood')}
            </ButtonLink>
          </div>
        </div>
      </header>
      <MobileDrawer locale={locale} open={menuOpen} onClose={closeMenu} id={DRAWER_ID} />
    </>
  );
}
