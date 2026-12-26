"use client";

import { PackageSearch, Phone } from "lucide-react";
import Link from "next/link";
import { type FormEvent, useState } from "react";
import { WhatsAppIcon } from "@/components/layout/whatsapp-icon";
import { useLastOrder } from "@/lib/order-store";
import { PHONE, PHONE_HREF, whatsappHref } from "@/lib/site";
import { useHydrated } from "@/lib/use-hydrated";
import { normalizePhone } from "./checkout-schema";

const pill =
  "flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full px-6 font-semibold transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring";
const fieldClass =
  "h-12 w-full rounded-xl border border-transparent bg-cream px-4 text-base outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50";

/** There is no live tracking yet, so the shop answers on WhatsApp. */
export function TrackOrder() {
  const hydrated = useHydrated();
  const order = useLastOrder((state) => state.order);
  const [phone, setPhone] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const id = String(new FormData(event.currentTarget).get("order")).trim();
    const message = [
      "Hello, what is the status of my order?",
      `Order number: ${id}`,
      `Mobile: ${phone}`,
    ].join("\n");
    window.open(whatsappHref(message), "_blank", "noopener");
  }

  return (
    <div className="rounded-card border bg-card p-5 shadow-card sm:p-8">
      <div className="text-center">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-accent text-brand">
          <PackageSearch aria-hidden="true" className="size-7" />
        </span>
        <h1 className="mt-4 text-3xl font-bold text-brand-deep">
          Track your order
        </h1>
        <p className="mt-2 text-muted-foreground">
          Send us your order number on WhatsApp and we will reply with the
          latest news.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
        <label className="grid gap-1.5 text-sm font-medium">
          Order number
          <input
            name="order"
            required
            pattern=".*\S.*"
            autoComplete="off"
            className={fieldClass}
          />
        </label>
        <label className="grid gap-1.5 text-sm font-medium">
          Mobile
          <input
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            required
            pattern="01[3-9][0-9]{8}"
            title="An 11-digit mobile number, like 01712345678"
            placeholder="01XXXXXXXXX"
            value={phone}
            onChange={(event) =>
              setPhone(normalizePhone(event.target.value).slice(0, 11))
            }
            className={fieldClass}
          />
        </label>
        <button
          type="submit"
          className={`${pill} bg-brand text-white hover:bg-brand-deep`}
        >
          <WhatsAppIcon className="size-4.5" />
          Ask on WhatsApp
        </button>
      </form>
      <a
        href={PHONE_HREF}
        className={`${pill} mt-2.5 border border-brand-deep hover:bg-accent`}
      >
        <Phone aria-hidden="true" className="size-4.5" />
        Call {PHONE}
      </a>

      {hydrated && order && (
        <Link
          href="/order/success"
          className="mt-4 block rounded-lg text-center font-medium text-brand outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring"
        >
          See your last order, {order.id}
        </Link>
      )}
    </div>
  );
}
