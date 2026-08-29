import { useCallback, useMemo, useState } from 'react';
import { CartLine, Product } from '../types';
import { TAX_RATE } from '../theme';

export interface CartTotals {
  itemCount: number;
  subtotal: number;
  tax: number;
  total: number;
}

export interface UseCart {
  lines: CartLine[];
  totals: CartTotals;
  addProduct: (product: Product) => void;
  incrementLine: (productId: string) => void;
  decrementLine: (productId: string) => void;
  removeLine: (productId: string) => void;
  clear: () => void;
}

function computeTotals(lines: CartLine[]): CartTotals {
  const subtotal = lines.reduce((sum, line) => sum + line.product.price * line.quantity, 0);
  const tax = Math.round(subtotal * TAX_RATE * 100) / 100;
  const total = Math.round((subtotal + tax) * 100) / 100;
  const itemCount = lines.reduce((sum, line) => sum + line.quantity, 0);
  return { itemCount, subtotal: Math.round(subtotal * 100) / 100, tax, total };
}

export function useCart(): UseCart {
  const [lines, setLines] = useState<CartLine[]>([]);

  const addProduct = useCallback((product: Product) => {
    setLines((prev) => {
      const existing = prev.find((line) => line.product.id === product.id);
      if (existing) {
        return prev.map((line) =>
          line.product.id === product.id ? { ...line, quantity: line.quantity + 1 } : line,
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  }, []);

  const incrementLine = useCallback((productId: string) => {
    setLines((prev) =>
      prev.map((line) =>
        line.product.id === productId ? { ...line, quantity: line.quantity + 1 } : line,
      ),
    );
  }, []);

  const decrementLine = useCallback((productId: string) => {
    setLines((prev) =>
      prev
        .map((line) =>
          line.product.id === productId ? { ...line, quantity: line.quantity - 1 } : line,
        )
        .filter((line) => line.quantity > 0),
    );
  }, []);

  const removeLine = useCallback((productId: string) => {
    setLines((prev) => prev.filter((line) => line.product.id !== productId));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const totals = useMemo(() => computeTotals(lines), [lines]);

  return { lines, totals, addProduct, incrementLine, decrementLine, removeLine, clear };
}
