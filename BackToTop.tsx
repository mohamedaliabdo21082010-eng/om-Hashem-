'use client';

import { useEffect, useState } from 'react';
import { ArrowUpIcon } from '@/components/ui/Icon';
import { getDictionary } from '@/i18n/dictionaries';
import type { Locale } from '@/i18n/config';

export function BackToTop({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setVisible(window.scrollY > 700);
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

  const toTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <button type="button" className="to-top" data-visible={visible} onClick={toTop} aria-label={t('ui.backToTop')} tabIndex={visible ? 0 : -1}>
      <ArrowUpIcon size={22} />
    </button>
  );
}
