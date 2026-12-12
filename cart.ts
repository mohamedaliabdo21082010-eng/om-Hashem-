import { MAX_QUANTITY, clampQuantity, isValidPiastres, lineTotal, type Piastres } from './money';

export const CART_STORAGE_KEY = 'omhashem.cart.v1';

export interface CartAddOn {
  id: string;
  name: { ar: string; en: string };
  price: Piastres;
}

/**
 * A cart line keeps a SNAPSHOT of display data only. Prices shown here are
 * for the UI; the server recomputes every price from the catalog at order
 * time (Phase 5), so a tampered localStorage can never change what is charged.
 */
export interface CartLine {
  /** Unique per (item + add-ons + note) so variants stay separate. */
  lineId: string;
  itemId: string;
  name: { ar: string; en: string };
  unitPrice: Piastres;
  quantity: number;
  image: string | null;
  addOns: CartAddOn[];
  note: string;
}

export type CartAction =
  | { type: 'hydrate'; lines: CartLine[] }
  | { type: 'add'; line: Omit<CartLine, 'lineId'> }
  | { type: 'increment'; lineId: string }
  | { type: 'decrement'; lineId: string }
  | { type: 'remove'; lineId: string }
  | { type: 'clear' };

export function makeLineId(itemId: string, addOns: CartAddOn[], note: string): string {
  const addOnKey = addOns.map((a) => a.id).sort().join('+');
  return `${itemId}|${addOnKey}|${note.trim().toLowerCase()}`;
}

export function unitPriceWithAddOns(base: Piastres, addOns: CartAddOn[]): Piastres {
  return addOns.reduce((sum, a) => sum + a.price, base);
}

export function cartReducer(state: CartLine[], action: CartAction): CartLine[] {
  switch (action.type) {
    case 'hydrate':
      return action.lines;

    case 'add': {
      const note = action.line.note.trim();
      const lineId = makeLineId(action.line.itemId, action.line.addOns, note);
      const qty = clampQuantity(action.line.quantity);
      const existing = state.find((l) => l.lineId === lineId);
      if (existing) {
        return state.map((l) =>
          l.lineId === lineId ? { ...l, quantity: Math.min(MAX_QUANTITY, l.quantity + qty) } : l,
        );
      }
      return [...state, { ...action.line, note, quantity: qty, lineId }];
    }

    case 'increment':
      return state.map((l) =>
        l.lineId === action.lineId ? { ...l, quantity: Math.min(MAX_QUANTITY, l.quantity + 1) } : l,
      );

    case 'decrement':
      // Reaching 0 removes the line — one consistent rule, no negative quantities.
      return state.flatMap((l) => {
        if (l.lineId !== action.lineId) return [l];
        return l.quantity <= 1 ? [] : [{ ...l, quantity: l.quantity - 1 }];
      });

    case 'remove':
      return state.filter((l) => l.lineId !== action.lineId);

    case 'clear':
      return [];

    default:
      return state;
  }
}

export function cartCount(lines: CartLine[]): number {
  return lines.reduce((n, l) => n + l.quantity, 0);
}

export function cartSubtotal(lines: CartLine[]): Piastres {
  return lines.reduce((sum, l) => sum + lineTotal(l.unitPrice, l.quantity), 0);
}

/* ---------- Validation of untrusted (stored) data ---------- */

const isString = (v: unknown): v is string => typeof v === 'string';
const isBilingual = (v: unknown): v is { ar: string; en: string } =>
  typeof v === 'object' && v !== null && isString((v as any).ar) && isString((v as any).en);

function validateAddOn(v: unknown): CartAddOn | null {
  if (typeof v !== 'object' || v === null) return null;
  const a = v as Record<string, unknown>;
  if (!isString(a.id) || !isBilingual(a.name) || !isValidPiastres(a.price)) return null;
  return { id: a.id, name: a.name, price: a.price };
}

function validateLine(v: unknown): CartLine | null {
  if (typeof v !== 'object' || v === null) return null;
  const l = v as Record<string, unknown>;
  if (!isString(l.itemId) || !isBilingual(l.name) || !isValidPiastres(l.unitPrice)) return null;
  if (typeof l.quantity !== 'number' || !Number.isFinite(l.quantity)) return null;
  const addOns = Array.isArray(l.addOns)
    ? l.addOns.map(validateAddOn).filter((a): a is CartAddOn => a !== null)
    : [];
  const note = isString(l.note) ? l.note.slice(0, 280) : '';
  const image = isString(l.image) ? l.image : null;
  return {
    lineId: makeLineId(l.itemId, addOns, note),
    itemId: l.itemId,
    name: l.name,
    unitPrice: l.unitPrice,
    quantity: clampQuantity(l.quantity),
    image,
    addOns,
    note,
  };
}

/** Accepts anything; returns only well-formed lines (or null if not an array). */
export function validateStoredCart(value: unknown): CartLine[] | null {
  if (!Array.isArray(value)) return null;
  return value.map(validateLine).filter((l): l is CartLine => l !== null);
}
