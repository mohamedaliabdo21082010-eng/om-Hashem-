import { describe, expect, it } from 'vitest';
import { clampQuantity, egpToPiastres, formatPrice, lineTotal, MAX_QUANTITY } from '@/lib/money';

describe('money', () => {
  it('converts EGP to piastres without float drift', () => {
    expect(egpToPiastres(0.1 + 0.2)).toBe(30);
    expect(egpToPiastres(45.5)).toBe(4550);
    expect(egpToPiastres(19.99)).toBe(1999);
  });
  it('rejects invalid amounts', () => {
    expect(() => egpToPiastres(-1)).toThrow();
    expect(() => egpToPiastres(NaN)).toThrow();
  });
  it('clamps quantity', () => {
    expect(clampQuantity(0)).toBe(1);
    expect(clampQuantity(-5)).toBe(1);
    expect(clampQuantity(NaN)).toBe(1);
    expect(clampQuantity('3')).toBe(1);
    expect(clampQuantity(1000)).toBe(MAX_QUANTITY);
    expect(clampQuantity(2.9)).toBe(2);
  });
  it('line total is guarded', () => {
    expect(lineTotal(1250, 3)).toBe(3750);
    expect(lineTotal(NaN, 3)).toBe(0);
    expect(lineTotal(-5, 3)).toBe(0);
  });
  it('formats prices in both locales', () => {
    expect(formatPrice(4500, 'en')).toBe('EGP 45');
    expect(formatPrice(4550, 'en')).toBe('EGP 45.50');
    expect(formatPrice(4500, 'ar')).toContain('ج.م');
    expect(formatPrice(NaN, 'en')).toBe('EGP 0');
  });
});
