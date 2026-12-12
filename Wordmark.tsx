import { restaurant } from '@/config/restaurant';
import type { Locale } from '@/i18n/config';

/**
 * TEMPORARY brand mark: arch (doorway) + typographic wordmark.
 * Replace with the official logo file once supplied (public/images/brand).
 */
export function ArchMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 28 34" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M3 33V14C3 7.4 7.9 2 14 2s11 5.4 11 12v19"
        stroke="var(--gold-500)"
        strokeWidth="2"
        strokeLinecap="round"
        pathLength="120"
        strokeDasharray="120"
        className="arch-stroke"
      />
      <path
        d="M9 33V16c0-3.3 2.2-6 5-6s5 2.7 5 6v17"
        stroke="var(--gold-300)"
        strokeOpacity="0.55"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Wordmark({ locale, size = 'md' }: { locale: Locale; size?: 'md' | 'lg' }) {
  return (
    <span className={`wordmark wordmark--${size}`}>
      <ArchMark className="wordmark__mark" />
      <span className="wordmark__text" data-locale={locale}>
        {restaurant.name[locale]}
      </span>
    </span>
  );
}
