"use client";

import { ShoppingCart } from "lucide-react";
import { IconButton } from "@/components/layout/icon-button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cartCount, cartSubtotal, useCart } from "@/lib/cart-store";
import { formatPrice } from "@/lib/product";

// The popover is a stand-in for the cart drawer.
export function CartButton() {
  const lines = useCart((state) => state.lines);
  const count = cartCount(lines);
  const items = `${count} ${count === 1 ? "item" : "items"}`;

  return (
    <Popover>
      <PopoverTrigger asChild>
        <IconButton aria-label={`Shopping bag, ${items}`}>
          <ShoppingCart />
          <span
            aria-hidden="true"
            className="absolute top-0 right-0 grid h-4.5 min-w-4.5 place-items-center rounded-full bg-brand px-1 text-[11px] font-bold text-white"
          >
            {count > 99 ? "99+" : count}
          </span>
        </IconButton>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-60 rounded-2xl p-4">
        {count === 0 ? (
          "Your bag is empty."
        ) : (
          <>
            <p className="flex justify-between font-semibold">
              <span>{items}</span>
              <span>{formatPrice(cartSubtotal(lines))}</span>
            </p>
            <p className="text-muted-foreground">Checkout is coming soon.</p>
          </>
        )}
      </PopoverContent>
    </Popover>
  );
}
