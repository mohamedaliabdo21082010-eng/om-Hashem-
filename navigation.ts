import type { MessageKey } from '@/i18n/dictionaries';

export interface NavItem {
  key: 'home' | 'menu' | 'offers' | 'about' | 'contact';
  /** Path relative to the locale root. '' = home. */
  path: string;
  label: MessageKey;
}

export const mainNav: readonly NavItem[] = [
  { key: 'home', path: '', label: 'nav.home' },
  { key: 'menu', path: '/menu', label: 'nav.menu' },
  { key: 'offers', path: '/offers', label: 'nav.offers' },
  { key: 'about', path: '/about', label: 'nav.about' },
  { key: 'contact', path: '/contact', label: 'nav.contact' },
] as const;
