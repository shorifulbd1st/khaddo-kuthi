"use client";

import { Check, ShoppingBag } from "lucide-react";
import { useRouter } from "next/navigation";
import { type MouseEvent, useEffect, useRef, useState } from "react";
import { QtyStepper } from "@/components/ui/qty-stepper";
import { MAX_QTY, useCart } from "@/lib/cart-store";
import { flyToCart } from "@/lib/fly-to-cart";
import { CHECKOUT_PATH } from "@/lib/navigation";
import { formatPrice, fullName } from "@/lib/product";
import { cn } from "@/lib/utils";
import type { Product } from "@/types";

const primaryButton =
  "flex cursor-pointer items-center justify-center gap-2 rounded-full bg-brand font-bold text-white transition-colors outline-none hover:bg-brand-deep focus-visible:ring-3 focus-visible:ring-ring";

export function PurchasePanel({ product }: { product: Product }) {
  const router = useRouter();
  const setQty = useCart((state) => state.setQty);
  const inBag = useCart(
    (state) =>
      state.lines.find((line) => line.slug === product.slug)?.qty ?? 0,
  );
  const [qty, setChosenQty] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  const [showBar, setShowBar] = useState(false);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  // The phone bar appears once the main buttons have scrolled off the top,
  // and leaves again before it would cover the footer.
  useEffect(() => {
    const buttons = buttonsRef.current;
    const footer = document.querySelector("footer");
    if (!buttons || !footer) return;

    let passedButtons = false;
    let footerVisible = false;
    const update = () => setShowBar(passedButtons && !footerVisible);

    // The area reaches far below the screen, so the buttons only leave it by
    // passing the top edge. A fast flick past them is therefore never missed.
    const buttonsObserver = new IntersectionObserver(
      ([entry]) => {
        passedButtons = !entry.isIntersecting;
        update();
      },
      { rootMargin: "0px 0px 100000px 0px" },
    );
    const footerObserver = new IntersectionObserver(([entry]) => {
      footerVisible = entry.isIntersecting;
      update();
    });
    buttonsObserver.observe(buttons);
    footerObserver.observe(footer);
    return () => {
      buttonsObserver.disconnect();
      footerObserver.disconnect();
      setShowBar(false);
    };
  }, []);

  if (product.availability === "out-of-stock") {
    return (
      <p className="rounded-full bg-muted py-3 text-center font-semibold text-muted-foreground">
        Out of stock
      </p>
    );
  }

  function addToBag(event: MouseEvent<HTMLButtonElement>) {
    flyToCart(event.currentTarget);
    setQty(product, inBag + qty);
    setJustAdded(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setJustAdded(false), 1800);
  }

  const total = formatPrice(product.price * qty);
  const label = justAdded ? (
    <>
      <Check aria-hidden="true" className="size-4.5" />
      Added to bag
    </>
  ) : (
    <>
      <ShoppingBag
        aria-hidden="true"
        className="hidden size-4.5 min-[360px]:block"
      />
      Add to bag · {total}
    </>
  );

  return (
    <>
      <div ref={buttonsRef} className="space-y-2.5">
        <div className="flex gap-2.5">
          <QtyStepper
            label={fullName(product)}
            value={qty}
            min={1}
            max={MAX_QTY}
            onChange={setChosenQty}
            className="h-12 w-28 shrink-0 min-[360px]:w-32 rounded-full border bg-white text-foreground"
          />
          <button
            type="button"
            onClick={addToBag}
            className={cn(primaryButton, "h-12 min-w-0 flex-1 px-3 text-[15px]")}
          >
            {label}
          </button>
        </div>
        <button
          type="button"
          onClick={() => {
            // Sets rather than adds, so pressing it again never doubles the order.
            setQty(product, qty);
            router.push(CHECKOUT_PATH);
          }}
          className="h-12 w-full cursor-pointer rounded-full border border-brand-deep font-semibold transition-colors outline-none hover:bg-brand-deep hover:text-white focus-visible:ring-3 focus-visible:ring-ring"
        >
          Buy now
        </button>
      </div>
      <p role="status" className="mt-2 text-sm text-brand empty:hidden">
        {inBag > 0 && `${inBag} in your bag`}
      </p>

      <div
        inert={!showBar}
        data-phone-bar={showBar || undefined}
        className={cn(
          "fixed inset-x-0 bottom-0 z-30 flex items-center gap-4 border-t bg-background/95 px-4.5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-4px_16px_#233c1114] backdrop-blur-md transition-[translate,visibility] duration-200 md:hidden",
          !showBar && "invisible translate-y-full",
        )}
      >
        <div className="min-w-0">
          <p lang="bn" className="truncate text-sm">
            {fullName(product)}
          </p>
          <p className="font-bold text-brand-deep">{total}</p>
        </div>
        <button
          type="button"
          onClick={addToBag}
          className={cn(primaryButton, "ml-auto h-11 shrink-0 px-5 text-sm")}
        >
          {justAdded ? "Added to bag" : "Add to bag"}
        </button>
      </div>
    </>
  );
}
