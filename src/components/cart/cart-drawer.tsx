"use client";

import { ArrowRight, ShoppingBag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { QtyStepper } from "@/components/ui/qty-stepper";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  cartCount,
  type CartLine,
  cartSubtotal,
  MAX_QTY,
  useCart,
  useCartDrawer,
} from "@/lib/cart-store";
import { CHECKOUT_PATH, SHOP_PATH } from "@/lib/navigation";
import { formatPrice, fullName, productHref } from "@/lib/product";

const wideButton =
  "flex h-12 items-center justify-center gap-2 rounded-full bg-brand-deep font-semibold text-white transition-colors outline-none hover:bg-brand focus-visible:ring-3 focus-visible:ring-ring";

export function CartDrawer() {
  const { open, setOpen } = useCartDrawer();
  const { lines, setQty } = useCart();
  const [removed, setRemoved] = useState<CartLine | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!removed) return;
    const timer = setTimeout(() => setRemoved(null), 5000);
    return () => clearTimeout(timer);
  }, [removed]);

  function remove(line: CartLine) {
    setQty(line, 0);
    setRemoved(line);
    // The pressed button is gone, so keep keyboard focus inside the drawer.
    titleRef.current?.focus();
  }

  return (
    <Sheet
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) setRemoved(null);
      }}
    >
      <SheetContent
        className="gap-0 bg-background data-[side=right]:w-full data-[side=right]:max-w-[min(24rem,92vw)]"
        onOpenAutoFocus={(event) => {
          opener.current = document.activeElement as HTMLElement | null;
          event.preventDefault();
          titleRef.current?.focus();
        }}
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          opener.current?.focus({ preventScroll: true });
        }}
      >
        <SheetTitle
          ref={titleRef}
          tabIndex={-1}
          className="border-b px-4 py-4.5 font-sans text-lg font-semibold outline-none sm:px-5"
        >
          Your bag ({cartCount(lines)})
        </SheetTitle>
        <SheetDescription className="sr-only">
          Products you have added
        </SheetDescription>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
            <span className="grid size-16 place-items-center rounded-full bg-accent text-brand">
              <ShoppingBag aria-hidden="true" className="size-7" />
            </span>
            <p className="text-lg font-semibold">Your bag is empty</p>
            <p className="text-muted-foreground">
              Add something good from our land.
            </p>
            <SheetClose asChild>
              <Link href={SHOP_PATH} className={`${wideButton} mt-2 px-7`}>
                Shop now
              </Link>
            </SheetClose>
          </div>
        ) : (
          <ul className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 sm:px-5">
            {lines.map((line) => (
              <li key={line.slug} className="flex gap-3 border-b py-4">
                <Image
                  src={line.image}
                  alt=""
                  width={64}
                  height={64}
                  className="size-16 shrink-0 rounded-lg bg-white object-contain"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex justify-between gap-3">
                    <SheetClose asChild>
                      <Link
                        href={productHref(line.slug)}
                        lang="bn"
                        className="rounded-sm text-[15px] leading-snug font-semibold outline-none hover:text-brand focus-visible:ring-3 focus-visible:ring-ring"
                      >
                        {fullName(line)}
                      </Link>
                    </SheetClose>
                    <p className="font-semibold">
                      {formatPrice(line.price * line.qty)}
                    </p>
                  </div>
                  <p className="mt-0.5 text-muted-foreground">
                    {formatPrice(line.price)}
                  </p>
                  <div className="mt-2 flex items-center gap-4">
                    <QtyStepper
                      label={fullName(line)}
                      value={line.qty}
                      min={1}
                      max={MAX_QTY}
                      onChange={(qty) => setQty(line, qty)}
                      className="h-10 w-30 rounded-lg border bg-white text-foreground"
                    />
                    <button
                      type="button"
                      aria-label={`Remove ${fullName(line)}`}
                      onClick={() => remove(line)}
                      className="min-h-10 cursor-pointer rounded-sm px-1 text-muted-foreground underline underline-offset-3 outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}

        <div role="status">
          {removed && (
            <div className="flex items-center justify-between gap-3 bg-accent px-4 py-2 sm:px-5">
              <span className="min-w-0 truncate">
                Removed <span lang="bn">{fullName(removed)}</span>
              </span>
              <button
                type="button"
                onClick={() => {
                  setQty(removed, removed.qty);
                  setRemoved(null);
                  titleRef.current?.focus();
                }}
                className="min-h-10 shrink-0 cursor-pointer rounded-sm px-2 font-bold text-brand underline underline-offset-3 outline-none focus-visible:ring-3 focus-visible:ring-ring"
              >
                Undo
              </button>
            </div>
          )}
        </div>

        {lines.length > 0 && (
          <div className="border-t px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-5">
            <p className="flex items-baseline justify-between">
              <span className="text-base">Subtotal</span>
              <span className="text-lg font-bold">
                {formatPrice(cartSubtotal(lines))}
              </span>
            </p>
            <p className="mt-1 mb-3.5 text-[13px] text-muted-foreground">
              Delivery is calculated at checkout. Pay when your order arrives.
            </p>
            <SheetClose asChild>
              <Link href={CHECKOUT_PATH} className={wideButton}>
                Checkout
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </SheetClose>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
