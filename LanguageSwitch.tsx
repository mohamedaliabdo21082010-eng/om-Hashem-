'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { GlobeIcon } from '@/components/ui/Icon';
import { getDictionary } from '@/i18n/dictionaries';
import { otherLocale, type Locale } from '@/i18n/config';
import { localePath, stripLocale } from '@/lib/paths';

/** Switches language while staying on the same page. */
export function LanguageSwitch({ locale, className = '' }: { locale: Locale; className?: string }) {
  const pathname = usePathname();
  const t = getDictionary(locale);
  const target = otherLocale(locale);
  return (
    <Link
      href={localePath(target, stripLocale(pathname))}
      hrefLang={target}
      lang={target}
      className={`lang-switch ${className}`}
      aria-label={t('lang.switchLabel')}
    >
      <GlobeIcon size={18} />
      <span>{t('lang.switchTo')}</span>
    </Link>
  );
}
