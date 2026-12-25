"use client";

import { ChevronDown, Plus, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { QtyStepper } from "@/components/ui/qty-stepper";
import {
  cartCount,
  cartSubtotal,
  cartWeight,
  MAX_QTY,
  useCart,
} from "@/lib/cart-store";
import { formatWeight } from "@/lib/delivery";
import { SHOP_PATH } from "@/lib/navigation";
import { formatPrice, fullName } from "@/lib/product";
import { cn } from "@/lib/utils";

/** `delivery` is null until a district has been chosen. */
export function OrderSummary({ delivery }: { delivery: number | null }) {
  const { lines, setQty } = useCart();
  const [expanded, setExpanded] = useState(false);
  const [couponOpen, setCouponOpen] = useState(false);
  const [couponTried, setCouponTried] = useState(false);
  const subtotal = cartSubtotal(lines);
  const count = cartCount(lines);
  const items = `${count} ${count === 1 ? "item" : "items"}`;
  const total = formatPrice(subtotal + (delivery ?? 0));

  return (
    <section
      aria-label="Your order"
      className="rounded-card border bg-card p-4 shadow-card sm:p-6 lg:sticky lg:top-[calc(var(--header-height)+1rem)]"
    >
      {/* Phones get a one-line summary that opens on tap. */}
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls="order-details"
        onClick={() => setExpanded(!expanded)}
        className="flex min-h-11 w-full cursor-pointer items-center gap-2 rounded-lg text-left font-semibold outline-none focus-visible:ring-3 focus-visible:ring-ring lg:hidden"
      >
        Your order · {items}
        <span className="ml-auto text-brand">{total}</span>
        <ChevronDown
          aria-hidden="true"
          className={cn("size-4 transition-transform", expanded && "rotate-180")}
        />
      </button>

      <div
        id="order-details"
        className={cn("max-lg:mt-3 lg:block", !expanded && "hidden")}
      >
        <div className="hidden items-center justify-between lg:flex">
          <h2 className="text-xl font-bold text-brand-deep">Your order</h2>
          <span className="rounded-full bg-accent px-3 py-1 text-xs font-medium">
            {items}
          </span>
        </div>

        <ul className="lg:mt-2 lg:max-h-[38dvh] lg:overflow-y-auto lg:overscroll-contain">
          {lines.map((line) => (
            <li
              key={line.slug}
              className="flex items-center gap-3 border-b py-3.5 last:border-0"
            >
              <div className="relative shrink-0">
                <Image
                  src={line.image}
                  alt=""
                  width={56}
                  height={56}
                  className="size-14 rounded-xl border bg-white object-contain"
                />
                <button
                  type="button"
                  aria-label={`Remove ${fullName(line)}`}
                  onClick={() => setQty(line, 0)}
                  className="absolute -top-2 -right-2 grid size-6 cursor-pointer place-items-center rounded-full border bg-white outline-none after:absolute after:-inset-2.5 hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring"
                >
                  <X aria-hidden="true" className="size-3" />
                </button>
              </div>
              <div className="min-w-0 flex-1">
                <p lang="bn" className="text-[15px] leading-snug font-semibold">
                  {fullName(line)}
                </p>
                <p className="text-[13px] text-muted-foreground">
                  {formatPrice(line.price)} × {line.qty}
                </p>
              </div>
              <div className="shrink-0 text-right">
                <p className="mb-1 font-semibold">
                  {formatPrice(line.price * line.qty)}
                </p>
                <QtyStepper
                  label={fullName(line)}
                  value={line.qty}
                  min={1}
                  max={MAX_QTY}
                  onChange={(qty) => setQty(line, qty)}
                  className="h-9 w-28 rounded-full bg-cream text-foreground"
                />
              </div>
            </li>
          ))}
        </ul>

        <dl className="mt-2 rounded-2xl bg-cream p-4 text-sm">
          <div className="flex justify-between">
            <dt>Subtotal</dt>
            <dd>{formatPrice(subtotal)}</dd>
          </div>
          <div className="mt-2.5 flex justify-between gap-3">
            <dt>
              Delivery{" "}
              <span className="text-muted-foreground">
                · {formatWeight(cartWeight(lines))}
              </span>
            </dt>
            <dd className={cn(delivery === null && "text-muted-foreground")}>
              {delivery === null ? "Choose a district" : formatPrice(delivery)}
            </dd>
          </div>
          <div className="mt-3 flex items-baseline justify-between border-t pt-3">
            <dt className="text-base font-semibold">
              {delivery === null ? "Total before delivery" : "Total"}
            </dt>
            <dd className="font-heading text-2xl font-bold text-brand lining-nums">
              {total}
            </dd>
          </div>
        </dl>

        {couponOpen ? (
          <form
            className="mt-3"
            onSubmit={(event) => {
              event.preventDefault();
              setCouponTried(true);
            }}
          >
            <div className="flex gap-2">
              <input
                name="coupon"
                required
                autoComplete="off"
                aria-label="Coupon code"
                placeholder="Coupon code"
                className="h-11 min-w-0 flex-1 rounded-full border bg-white px-4 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 sm:text-sm"
              />
              <Button
                type="submit"
                variant="outline"
                className="h-11 rounded-full px-5"
              >
                Apply
              </Button>
            </div>
            <p role="status" className="mt-2 text-sm text-destructive empty:hidden">
              {couponTried && "Coupons are not available yet."}
            </p>
          </form>
        ) : (
          <button
            type="button"
            onClick={() => setCouponOpen(true)}
            className="mt-2 flex min-h-11 cursor-pointer items-center gap-1.5 rounded-lg px-1 text-sm outline-none hover:text-brand focus-visible:ring-3 focus-visible:ring-ring"
          >
            <Plus aria-hidden="true" className="size-3.5" />
            Have a coupon?
          </button>
        )}
        <Link
          href={SHOP_PATH}
          className="mx-auto mt-1 flex min-h-11 w-fit items-center gap-1.5 rounded-lg px-2 text-sm font-medium text-brand outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring"
        >
          <Plus aria-hidden="true" className="size-3.5" />
          Add more items
        </Link>
      </div>
    </section>
  );
}
