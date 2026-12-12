import { describe, expect, it } from 'vitest';
import { localePath, stripLocale } from '@/lib/paths';

describe('paths', () => {
  it('strips locale with or without trailing slash', () => {
    expect(stripLocale('/ar')).toBe('');
    expect(stripLocale('/ar/')).toBe('');
    expect(stripLocale('/ar/menu')).toBe('/menu');
    expect(stripLocale('/en/menu/')).toBe('/menu');
    expect(stripLocale('/')).toBe('');
  });
  it('builds locale paths', () => {
    expect(localePath('en', '/menu')).toBe('/en/menu');
    expect(localePath('ar', '')).toBe('/ar');
  });
});
