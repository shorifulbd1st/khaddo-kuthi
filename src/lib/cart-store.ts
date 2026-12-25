import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { Product } from "@/types";

export const MAX_QTY = 99;

export type CartProduct = Pick<
  Product,
  "slug" | "name" | "size" | "price" | "grams" | "image"
>;
export type CartLine = CartProduct & { qty: number };

type CartState = {
  lines: CartLine[];
  /** Adds, updates or (with 0) removes a product. */
  setQty: (product: CartProduct, qty: number) => void;
};

// Storage can be blocked or full. The cart then simply lasts until the tab closes.
const safeStorage = {
  getItem(key: string) {
    if (typeof window === "undefined") return null;
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  setItem(key: string, value: string) {
    try {
      localStorage.setItem(key, value);
    } catch {}
  },
  removeItem(key: string) {
    try {
      localStorage.removeItem(key);
    } catch {}
  },
};

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      setQty: ({ slug, name, size, price, grams, image }, qty) =>
        set(({ lines }) => {
          if (qty <= 0) return { lines: lines.filter((l) => l.slug !== slug) };
          const line = {
            slug,
            name,
            size,
            price,
            grams,
            image,
            qty: Math.min(qty, MAX_QTY),
          };
          return {
            lines: lines.some((l) => l.slug === slug)
              ? lines.map((l) => (l.slug === slug ? line : l))
              : [...lines, line],
          };
        }),
    }),
    {
      name: "khaddo-kuthi-cart",
      version: 1,
      storage: createJSONStorage(() => safeStorage),
    },
  ),
);

export function cartCount(lines: CartLine[]) {
  return lines.reduce((sum, line) => sum + line.qty, 0);
}

export function cartSubtotal(lines: CartLine[]) {
  return lines.reduce((sum, line) => sum + line.price * line.qty, 0);
}
