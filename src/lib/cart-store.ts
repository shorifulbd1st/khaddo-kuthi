import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { safeStorage } from "@/lib/safe-storage";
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
  /** Brings saved lines up to date and drops products that can no longer be bought. */
  refresh: (products: Product[]) => void;
  clear: () => void;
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
      refresh: (products) =>
        set(({ lines }) => ({
          lines: lines.flatMap((line) => {
            const product = products.find(({ slug }) => slug === line.slug);
            if (!product || product.availability === "out-of-stock") return [];
            const { name, size, price, grams, image } = product;
            return [{ ...line, name, size, price, grams, image }];
          }),
        })),
      clear: () => set({ lines: [] }),
    }),
    {
      name: "khaddo-kuthi-cart",
      // Older versions saved other product names; those bags start empty.
      version: 3,
      migrate: () => ({ lines: [] }),
      storage: createJSONStorage(() => safeStorage("localStorage")),
    },
  ),
);

export function cartCount(lines: CartLine[]) {
  return lines.reduce((sum, line) => sum + line.qty, 0);
}

export function cartSubtotal(lines: CartLine[]) {
  return lines.reduce((sum, line) => sum + line.price * line.qty, 0);
}

export function cartWeight(lines: CartLine[]) {
  return lines.reduce((sum, line) => sum + line.grams * line.qty, 0);
}

export const useCartDrawer = create<{
  open: boolean;
  setOpen: (open: boolean) => void;
}>()((set) => ({ open: false, setOpen: (open) => set({ open }) }));
