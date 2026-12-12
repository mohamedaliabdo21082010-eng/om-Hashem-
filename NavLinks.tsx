'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { mainNav } from '@/config/navigation';
import { getDictionary } from '@/i18n/dictionaries';
import type { Locale } from '@/i18n/config';
import { localePath, stripLocale } from '@/lib/paths';

export function NavLinks({ locale, onNavigate, className = '' }: { locale: Locale; onNavigate?: () => void; className?: string }) {
  const pathname = usePathname();
  const t = getDictionary(locale);
  const current = stripLocale(pathname);

  return (
    <ul className={`nav-links ${className}`}>
      {mainNav.map((item) => {
        const active = item.path === '' ? current === '' : current === item.path || current.startsWith(`${item.path}/`);
        return (
          <li key={item.key}>
            <Link
              href={localePath(locale, item.path)}
              className="nav-link"
              aria-current={active ? 'page' : undefined}
              onClick={onNavigate}
            >
              {t(item.label)}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
