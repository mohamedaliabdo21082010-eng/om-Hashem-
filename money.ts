/**
 * Money is ALWAYS an integer number of piastres (1 EGP = 100).
 * Never do arithmetic on floating-point EGP amounts: 0.1 + 0.2 !== 0.3.
 */
export type Piastres = number;

export const MAX_QUANTITY = 99;

export function isValidPiastres(value: unknown): value is Piastres {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0;
}

/** Converts a human EGP amount (e.g. 45.5) to piastres without float drift. */
export function egpToPiastres(egp: number): Piastres {
  if (!Number.isFinite(egp) || egp < 0) throw new RangeError('Invalid EGP amount');
  return Math.round(egp * 100);
}

export function clampQuantity(value: unknown): number {
  const n = typeof value === 'number' ? Math.trunc(value) : NaN;
  if (!Number.isFinite(n)) return 1;
  return Math.min(MAX_QUANTITY, Math.max(1, n));
}

/** line total = unit price × quantity, guarded against NaN / negatives. */
export function lineTotal(unitPrice: Piastres, quantity: number): Piastres {
  if (!isValidPiastres(unitPrice)) return 0;
  return unitPrice * clampQuantity(quantity);
}

export function formatPrice(amount: Piastres, locale: 'ar' | 'en'): string {
  const safe = isValidPiastres(amount) ? amount : 0;
  const egp = safe / 100;
  const hasFraction = safe % 100 !== 0;
  const number = new Intl.NumberFormat(locale === 'ar' ? 'ar-EG' : 'en-EG', {
    minimumFractionDigits: hasFraction ? 2 : 0,
    maximumFractionDigits: 2,
  }).format(egp);
  return locale === 'ar' ? `${number} ج.م` : `EGP ${number}`;
}
