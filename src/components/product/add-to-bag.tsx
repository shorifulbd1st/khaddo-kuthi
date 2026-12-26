"use client";

import { ShoppingBag } from "lucide-react";
import { useRef } from "react";
import { flushSync } from "react-dom";
import { QtyStepper } from "@/components/ui/qty-stepper";
import { MAX_QTY, useCart } from "@/lib/cart-store";
import { bumpCart, flyToCart } from "@/lib/fly-to-cart";
import { fullName } from "@/lib/product";
import type { Product } from "@/types";

export function AddToBag({ product }: { product: Product }) {
  const ref = useRef<HTMLDivElement>(null);
  const setQty = useCart((state) => state.setQty);
  const qty = useCart(
    (state) =>
      state.lines.find((line) => line.slug === product.slug)?.qty ?? 0,
  );

  // The pressed button disappears when these two swap, so keyboard focus is moved along.
  function swap(nextQty: number, focusSelector: string) {
    flushSync(() => setQty(product, nextQty));
    ref.current
      ?.querySelector<HTMLElement>(focusSelector)
      ?.focus({ preventScroll: true });
  }

  if (product.availability === "out-of-stock") {
    return (
      <p className="flex h-11 items-center justify-center rounded-xl bg-muted text-sm font-semibold text-muted-foreground">
        Out of stock
      </p>
    );
  }

  return (
    <div ref={ref}>
      {qty > 0 ? (
        <QtyStepper
          label={fullName(product)}
          value={qty}
          max={MAX_QTY}
          onChange={(next) => {
            if (next === 0) return swap(0, "[data-add]");
            setQty(product, next);
            if (next > qty) bumpCart();
          }}
        />
      ) : (
        <button
          type="button"
          data-add
          aria-label={`Add ${fullName(product)} to bag`}
          onClick={(event) => {
            flyToCart(event.currentTarget);
            swap(1, "[data-increase]");
          }}
          className="flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand text-sm font-semibold text-white transition-colors outline-none hover:bg-brand-deep focus-visible:ring-3 focus-visible:ring-ring"
        >
          <ShoppingBag aria-hidden="true" className="size-4" />
          Add to bag
        </button>
      )}
    </div>
  );
}
