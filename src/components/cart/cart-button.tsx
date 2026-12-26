"use client";

import { ShoppingCart } from "lucide-react";
import { IconButton } from "@/components/layout/icon-button";
import { cartCount, useCart, useCartDrawer } from "@/lib/cart-store";

export function CartButton() {
  const count = useCart((state) => cartCount(state.lines));
  const { open, setOpen } = useCartDrawer();

  return (
    <IconButton
      aria-label={`Shopping bag, ${count} ${count === 1 ? "item" : "items"}`}
      aria-haspopup="dialog"
      aria-expanded={open}
      onClick={() => setOpen(true)}
    >
      <ShoppingCart />
      <span
        aria-hidden="true"
        data-cart-bump
        className="absolute top-0 right-0 grid h-4.5 min-w-4.5 place-items-center rounded-full bg-brand-lime px-1 text-[11px] font-bold text-brand-deep transition-colors duration-500 group-data-scrolled/header:bg-brand group-data-scrolled/header:text-white"
      >
        {count > 99 ? "99+" : count}
      </span>
    </IconButton>
  );
}
