'use client';

import {
  createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState, type ReactNode,
} from 'react';
import {
  CART_STORAGE_KEY, cartCount, cartReducer, cartSubtotal, validateStoredCart, type CartLine,
} from '@/lib/cart';
import { readStorage, writeStorage } from '@/lib/storage';
import { getDictionary } from '@/i18n/dictionaries';
import type { Locale } from '@/i18n/config';
import { useToast } from './ToastProvider';

interface CartContextValue {
  lines: CartLine[];
  count: number;
  subtotal: number;
  isOpen: boolean;
  isHydrated: boolean;
  open: () => void;
  close: () => void;
  add: (line: Omit<CartLine, 'lineId'>) => void;
  increment: (lineId: string) => void;
  decrement: (lineId: string) => void;
  remove: (lineId: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
  return ctx;
}

export function CartProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  const t = getDictionary(locale);
  const toast = useToast();
  const [lines, dispatch] = useReducer(cartReducer, [] as CartLine[]);
  const [isOpen, setOpen] = useState(false);
  const [isHydrated, setHydrated] = useState(false);
  const warnedRef = useRef(false);

  // Hydrate after mount (localStorage does not exist during SSR).
  useEffect(() => {
    const stored = readStorage(CART_STORAGE_KEY, validateStoredCart);
    if (stored) dispatch({ type: 'hydrate', lines: stored });
    setHydrated(true);
  }, []);

  // Persist on change — but never before hydration, or we would wipe the saved cart.
  useEffect(() => {
    if (!isHydrated) return;
    const ok = writeStorage(CART_STORAGE_KEY, lines);
    if (!ok && !warnedRef.current) {
      warnedRef.current = true;
      toast(t('cart.storageError'), 'error');
    }
  }, [lines, isHydrated, toast, t]);

  // Keep multiple tabs in sync.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== CART_STORAGE_KEY) return;
      dispatch({ type: 'hydrate', lines: readStorage(CART_STORAGE_KEY, validateStoredCart) ?? [] });
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const open = useCallback(() => setOpen(true), []);
  const close = useCallback(() => setOpen(false), []);

  const add = useCallback(
    (line: Omit<CartLine, 'lineId'>) => {
      dispatch({ type: 'add', line });
      toast(t('cart.added'), 'success');
    },
    [toast, t],
  );
  const increment = useCallback((lineId: string) => dispatch({ type: 'increment', lineId }), []);
  const decrement = useCallback((lineId: string) => dispatch({ type: 'decrement', lineId }), []);
  const remove = useCallback(
    (lineId: string) => {
      dispatch({ type: 'remove', lineId });
      toast(t('cart.removed'), 'info');
    },
    [toast, t],
  );
  const clear = useCallback(() => dispatch({ type: 'clear' }), []);

  const value = useMemo<CartContextValue>(
    () => ({
      lines, count: cartCount(lines), subtotal: cartSubtotal(lines), isOpen, isHydrated,
      open, close, add, increment, decrement, remove, clear,
    }),
    [lines, isOpen, isHydrated, open, close, add, increment, decrement, remove, clear],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
