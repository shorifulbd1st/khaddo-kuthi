"use client";

import { ShoppingBag } from "lucide-react";
import { usePathname } from "next/navigation";
import {
  cartCount,
  cartSubtotal,
  useCart,
  useCartDrawer,
} from "@/lib/cart-store";
import { CHECKOUT_PATH } from "@/lib/navigation";
import { formatPrice } from "@/lib/product";

/** Tab on the right edge of the screen. Appears once something is in the bag. */
export function CartTab() {
  const lines = useCart((state) => state.lines);
  const setOpen = useCartDrawer((state) => state.setOpen);
  const pathname = usePathname();
  const count = cartCount(lines);

  if (count === 0 || pathname === CHECKOUT_PATH) return null;

  const items = `${count} ${count === 1 ? "item" : "items"}`;
  const subtotal = formatPrice(cartSubtotal(lines));

  return (
    <button
      type="button"
      data-cart-bump
      aria-label={`Open your bag: ${items}, ${subtotal}`}
      aria-haspopup="dialog"
      onClick={() => setOpen(true)}
      className="fixed top-[42%] right-0 z-30 min-w-15 cursor-pointer origin-right overflow-hidden rounded-l-xl text-center text-[11px] font-semibold shadow-[0_6px_20px_#123c1940] outline-none motion-safe:animate-in motion-safe:slide-in-from-right focus-visible:ring-3 focus-visible:ring-ring sm:min-w-17 sm:text-xs"
    >
      <span className="flex flex-col items-center gap-1 bg-brand-deep px-2 py-2 text-white">
        <ShoppingBag aria-hidden="true" className="size-4.5" />
        {items}
      </span>
      <span className="block bg-white px-2 py-1.5 text-brand-deep">
        {subtotal}
      </span>
    </button>
  );
}
