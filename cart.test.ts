import { describe, expect, it } from 'vitest';
import {
  cartCount, cartReducer, cartSubtotal, makeLineId, unitPriceWithAddOns, validateStoredCart,
  type CartLine,
} from '@/lib/cart';
import { safeParse } from '@/lib/storage';

const base = {
  itemId: 'sample-1',
  name: { ar: 'عينة', en: 'Sample' },
  unitPrice: 1000,
  quantity: 1,
  image: null,
  addOns: [],
  note: '',
};

describe('cart reducer', () => {
  it('adds a new line and merges identical ones', () => {
    let s: CartLine[] = [];
    s = cartReducer(s, { type: 'add', line: base });
    s = cartReducer(s, { type: 'add', line: { ...base, quantity: 2 } });
    expect(s).toHaveLength(1);
    expect(s[0].quantity).toBe(3);
  });
  it('keeps different add-on / note variants separate', () => {
    const addOn = { id: 'x', name: { ar: 'إضافة', en: 'Extra' }, price: 500 };
    let s: CartLine[] = [];
    s = cartReducer(s, { type: 'add', line: base });
    s = cartReducer(s, { type: 'add', line: { ...base, addOns: [addOn] } });
    s = cartReducer(s, { type: 'add', line: { ...base, note: 'no onions' } });
    expect(s).toHaveLength(3);
  });
  it('decrement at 1 removes the line; never goes negative', () => {
    let s = cartReducer([], { type: 'add', line: base });
    s = cartReducer(s, { type: 'decrement', lineId: s[0].lineId });
    expect(s).toHaveLength(0);
    expect(cartReducer(s, { type: 'decrement', lineId: 'nope' })).toHaveLength(0);
  });
  it('caps quantity at 99', () => {
    let s = cartReducer([], { type: 'add', line: { ...base, quantity: 99 } });
    s = cartReducer(s, { type: 'increment', lineId: s[0].lineId });
    expect(s[0].quantity).toBe(99);
  });
  it('computes count and subtotal incl. add-ons', () => {
    const addOn = { id: 'x', name: { ar: 'إضافة', en: 'Extra' }, price: 250 };
    const unit = unitPriceWithAddOns(1000, [addOn]);
    const s = cartReducer([], { type: 'add', line: { ...base, unitPrice: unit, quantity: 2, addOns: [addOn] } });
    expect(cartCount(s)).toBe(2);
    expect(cartSubtotal(s)).toBe(2500);
  });
  it('clear empties the cart', () => {
    const s = cartReducer([], { type: 'add', line: base });
    expect(cartReducer(s, { type: 'clear' })).toEqual([]);
  });
  it('line ids are stable regardless of add-on order', () => {
    const a = { id: 'a', name: { ar: '', en: '' }, price: 1 };
    const b = { id: 'b', name: { ar: '', en: '' }, price: 1 };
    expect(makeLineId('i', [a, b], '')).toBe(makeLineId('i', [b, a], ''));
  });
});

describe('stored cart validation', () => {
  it('survives corrupted JSON', () => {
    expect(safeParse('{not json', validateStoredCart)).toBeNull();
    expect(safeParse(null, validateStoredCart)).toBeNull();
  });
  it('rejects non-arrays and drops malformed lines', () => {
    expect(validateStoredCart({ a: 1 })).toBeNull();
    const out = validateStoredCart([base, { itemId: 5 }, null, 'x', { ...base, unitPrice: -1 }]);
    expect(out).toHaveLength(1);
  });
  it('sanitizes quantity and note', () => {
    const out = validateStoredCart([{ ...base, quantity: 99999, note: 'a'.repeat(1000) }])!;
    expect(out[0].quantity).toBe(99);
    expect(out[0].note.length).toBe(280);
  });
});
