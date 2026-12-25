"use client";

import { useRouter } from "next/navigation";
import { useCart } from "@/lib/cart-store";
import { CHECKOUT_PATH } from "@/lib/navigation";
import { fullName } from "@/lib/product";
import type { Product } from "@/types";

export function BuyNow({ product }: { product: Product }) {
  const router = useRouter();
  const setQty = useCart((state) => state.setQty);

  if (product.availability === "out-of-stock") return null;

  return (
    <button
      type="button"
      aria-label={`Buy ${fullName(product)} now`}
      onClick={() => {
        const inBag = useCart
          .getState()
          .lines.find((line) => line.slug === product.slug);
        if (!inBag) setQty(product, 1);
        router.push(CHECKOUT_PATH);
      }}
      className="h-11 w-full cursor-pointer rounded-xl border border-brand text-sm font-bold text-brand transition-colors outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring"
    >
      Buy now
    </button>
  );
}
