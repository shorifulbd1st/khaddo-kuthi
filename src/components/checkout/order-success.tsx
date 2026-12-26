"use client";

import { Check, Phone } from "lucide-react";
import Link from "next/link";
import { ORDERS_ARE_LIVE } from "@/lib/api/orders";
import { SHOP_PATH } from "@/lib/navigation";
import { orderMessage, useLastOrder } from "@/lib/order-store";
import { formatPrice, fullName } from "@/lib/product";
import { PHONE, PHONE_HREF, whatsappHref } from "@/lib/site";
import { useHydrated } from "@/lib/use-hydrated";
import { WhatsAppIcon } from "@/components/layout/whatsapp-icon";

const pill =
  "flex h-12 items-center justify-center gap-2 rounded-full px-6 font-semibold transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring";

export function OrderSuccess() {
  const hydrated = useHydrated();
  const order = useLastOrder((state) => state.order);

  if (!hydrated) {
    return (
      <p role="status" className="py-32 text-center text-muted-foreground">
        Loading your order…
      </p>
    );
  }

  if (!order) {
    return (
      <div className="py-24 text-center">
        <h1 className="text-3xl font-bold text-brand-deep">No recent order</h1>
        <Link
          href={SHOP_PATH}
          className={`${pill} mx-auto mt-5 w-fit bg-brand text-white hover:bg-brand-deep`}
        >
          Shop now
        </Link>
      </div>
    );
  }

  return (
    <div className="rounded-card border bg-card p-5 text-center shadow-card sm:p-8">
      <span className="mx-auto grid size-14 place-items-center rounded-full bg-brand text-white">
        <Check aria-hidden="true" className="size-7" />
      </span>
      <h1 className="mt-4 text-3xl font-bold text-brand-deep">
        {ORDERS_ARE_LIVE ? "Thank you for your order" : "Test order complete"}
      </h1>
      <p className="mt-2 text-muted-foreground">
        Order <strong className="text-foreground">{order.id}</strong>
      </p>
      {ORDERS_ARE_LIVE ? (
        <p className="mt-1 text-muted-foreground">
          We will call {order.phone} to confirm it.
        </p>
      ) : (
        <p className="mt-3 rounded-xl bg-[#fdf1df] px-4 py-3 text-sm text-[#7a4206]">
          This order was not sent to the shop. To order for real, send it on
          WhatsApp with the button below.
        </p>
      )}

      <ul className="mt-6 border-t text-left">
        {order.lines.map((line) => (
          <li
            key={line.slug}
            className="flex justify-between gap-4 border-b py-3"
          >
            <span>
              <span>{fullName(line)}</span>{" "}
              <span className="text-muted-foreground">× {line.qty}</span>
            </span>
            <span>{formatPrice(line.price * line.qty)}</span>
          </li>
        ))}
      </ul>
      <dl className="mt-3 space-y-2 text-left">
        <div className="flex justify-between">
          <dt>Delivery</dt>
          <dd>{formatPrice(order.delivery)}</dd>
        </div>
        <div className="flex items-baseline justify-between font-semibold">
          <dt>Total, cash on delivery</dt>
          <dd className="font-heading text-2xl font-semibold text-brand lining-nums">
            {formatPrice(order.subtotal + order.delivery)}
          </dd>
        </div>
      </dl>
      <p className="mt-4 rounded-xl bg-cream px-4 py-3 text-left text-sm break-words text-muted-foreground">
        {order.name}, {order.phone}
        <br />
        {order.address}, {order.district}
      </p>

      <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
        <a
          href={whatsappHref(orderMessage(order))}
          target="_blank"
          rel="noopener noreferrer"
          className={`${pill} bg-brand text-white hover:bg-brand-deep`}
        >
          <WhatsAppIcon className="size-4.5" />
          Send on WhatsApp
        </a>
        <a
          href={PHONE_HREF}
          className={`${pill} border border-brand-deep hover:bg-accent`}
        >
          <Phone aria-hidden="true" className="size-4.5" />
          Call {PHONE}
        </a>
      </div>
      <Link
        href={SHOP_PATH}
        className="mt-3 inline-flex min-h-11 items-center rounded-lg px-3 font-medium text-brand outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring"
      >
        Continue shopping
      </Link>
    </div>
  );
}
