import { locales, type Locale } from '@/i18n/config';

/** '/ar/menu' -> '/menu', '/ar' -> '' */
export function stripLocale(pathname: string): string {
  // trailingSlash:true makes pathnames look like '/ar/menu/' — normalise first.
  const clean = pathname.replace(/\/+$/, '');
  const [, first, ...rest] = clean.split('/');
  if (first && (locales as readonly string[]).includes(first)) {
    return rest.length ? `/${rest.join('/')}` : '';
  }
  return clean;
}

export const localePath = (locale: Locale, path: string) => `/${locale}${path}`;
