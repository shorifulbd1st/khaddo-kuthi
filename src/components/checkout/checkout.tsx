"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  Banknote,
  Eye,
  MapPin,
  Phone,
  Plus,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { type ReactNode, useEffect, useState } from "react";
import { type FieldError, useForm, useWatch } from "react-hook-form";
import { createOrder, ORDERS_ARE_LIVE } from "@/lib/api/orders";
import {
  cartSubtotal,
  cartWeight,
  useCart,
  useCartDrawer,
} from "@/lib/cart-store";
import { deliveryCharge, districts } from "@/lib/delivery";
import { SHOP_PATH } from "@/lib/navigation";
import { useLastOrder, useSavedCustomer } from "@/lib/order-store";
import { formatPrice } from "@/lib/product";
import { useHydrated } from "@/lib/use-hydrated";
import { cn } from "@/lib/utils";
import type { Product } from "@/types";
import {
  type CheckoutData,
  type CheckoutInput,
  checkoutSchema,
  normalizePhone,
} from "./checkout-schema";
import { OrderSummary } from "./order-summary";

const fieldClass =
  "w-full rounded-xl border border-transparent bg-cream pr-3.5 pl-11 text-base outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive";

const promises = [
  { icon: Banknote, text: "Pay on delivery" },
  { icon: Eye, text: "Check before you pay" },
  { icon: Phone, text: "We call to confirm" },
];

function Field({
  id,
  label,
  icon,
  error,
  className,
  children,
}: {
  id: string;
  label: string;
  icon: ReactNode;
  error?: FieldError;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      <div className="relative">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-3.5 left-4 text-muted-foreground [&_svg]:size-4.5"
        >
          {icon}
        </span>
        {children}
      </div>
      <p id={`${id}-error`} className="mt-1 text-sm text-destructive empty:hidden">
        {error?.message}
      </p>
    </div>
  );
}

function StepTitle({ step, children }: { step: number; children: ReactNode }) {
  return (
    <h2 className="flex items-center gap-3 text-xl font-bold text-brand-deep">
      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-accent font-sans text-sm">
        {step}
      </span>
      {children}
    </h2>
  );
}

function Status({ children }: { children: ReactNode }) {
  return (
    <p role="status" className="py-32 text-center text-muted-foreground">
      {children}
    </p>
  );
}

export function Checkout({ products }: { products: Product[] }) {
  const [placed, setPlaced] = useState(false);

  // Next.js keeps this page around after leaving it, so start fresh next time.
  useEffect(() => () => setPlaced(false), []);

  // Dropping the form here gives the next order a new one, without old input.
  if (placed) return <Status>Finishing your order…</Status>;
  return <CheckoutForm products={products} onPlaced={() => setPlaced(true)} />;
}

function CheckoutForm({
  products,
  onPlaced,
}: {
  products: Product[];
  onPlaced: () => void;
}) {
  const router = useRouter();
  const hydrated = useHydrated();
  const { lines, refresh, clear } = useCart();
  const openBag = useCartDrawer((state) => state.setOpen);
  const setOrder = useLastOrder((state) => state.setOrder);
  const { customer, setCustomer } = useSavedCustomer();
  const [noteOpen, setNoteOpen] = useState(false);
  const [failed, setFailed] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutInput, unknown, CheckoutData>({
    resolver: zodResolver(checkoutSchema),
    // Fills in a returning customer's details once the browser data is readable.
    values: {
      name: "",
      phone: "",
      district: "",
      address: "",
      ...(hydrated ? customer : null),
      note: "",
    },
    resetOptions: { keepDirtyValues: true },
  });
  const district = useWatch({ control, name: "district" });

  // Saved bags may hold old prices.
  useEffect(() => refresh(products), [products, refresh]);

  if (!hydrated) return <Status>Loading your bag…</Status>;

  if (lines.length === 0) {
    return (
      <div className="py-24 text-center">
        <h2 className="text-2xl font-bold text-brand-deep">Your bag is empty</h2>
        <p className="mt-2 mb-5 text-muted-foreground">
          Add a product first, then come back to check out.
        </p>
        <Link
          href={SHOP_PATH}
          className="inline-flex h-12 items-center rounded-sm bg-brand px-7 font-semibold text-white outline-none hover:bg-brand-deep focus-visible:ring-3 focus-visible:ring-ring"
        >
          Shop now
        </Link>
      </div>
    );
  }

  const subtotal = cartSubtotal(lines);
  const delivery = districts.includes(district)
    ? deliveryCharge(district, cartWeight(lines))
    : null;

  async function placeOrder(data: CheckoutData) {
    setFailed(false);
    const charge = deliveryCharge(data.district, cartWeight(lines));
    try {
      const { id } = await createOrder({
        ...data,
        items: lines.map(({ slug, qty }) => ({ slug, qty })),
      });
      const { name, phone, district, address } = data;
      setCustomer({ name, phone, district, address });
      setOrder({ ...data, id, lines, subtotal, delivery: charge });
      onPlaced();
      clear();
      router.push("/order/success");
    } catch {
      setFailed(true);
    }
  }

  const phoneField = register("phone");

  const describe = (name: keyof CheckoutInput) => ({
    id: name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  return (
    <>
      <ol aria-label="Checkout steps" className="flex items-center gap-2 text-sm">
        <li>
          <button
            type="button"
            onClick={() => openBag(true)}
            className="-ml-2 min-h-11 cursor-pointer rounded-full px-2 text-brand outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring"
          >
            Bag
          </button>
        </li>
        <li
          aria-current="step"
          className="flex items-center gap-2 rounded-full bg-brand-deep px-4 py-2 font-semibold text-white before:h-0.5 before:w-6 before:bg-brand-lime"
        >
          Address
        </li>
        <li className="flex items-center gap-2 px-2 text-muted-foreground before:h-px before:w-6 before:bg-[#c9d3bd]">
          Confirm
        </li>
      </ol>

      <div className="mt-4 grid items-start gap-4 lg:grid-cols-[1fr_1.15fr] lg:gap-6">
        <OrderSummary delivery={delivery} />

        <form
          noValidate
          onSubmit={handleSubmit(placeOrder)}
          className="rounded-card border bg-card p-4 shadow-card sm:p-6"
        >
          <StepTitle step={1}>Where should we deliver?</StepTitle>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Field
              id="name"
              label="Name"
              icon={<UserRound />}
              error={errors.name}
            >
              <input
                {...register("name")}
                {...describe("name")}
                autoComplete="name"
                className={cn(fieldClass, "h-12")}
              />
            </Field>
            <Field
              id="phone"
              label="Mobile"
              icon={<Phone />}
              error={errors.phone}
            >
              <input
                {...phoneField}
                onChange={(event) => {
                  // Only digits stay in the box, also when a number is pasted.
                  const input = event.target;
                  const digits = normalizePhone(input.value).slice(0, 11);
                  if (input.value !== digits) input.value = digits;
                  return phoneField.onChange(event);
                }}
                {...describe("phone")}
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                placeholder="01XXXXXXXXX"
                className={cn(fieldClass, "h-12")}
              />
            </Field>
            <Field
              id="district"
              label="District"
              icon={<MapPin />}
              error={errors.district}
              className="sm:col-span-2"
            >
              <select
                {...register("district")}
                {...describe("district")}
                autoComplete="address-level1"
                className={cn(fieldClass, "h-12 cursor-pointer")}
              >
                <option value="">Choose your district</option>
                {districts.map((name) => (
                  <option key={name}>{name}</option>
                ))}
              </select>
            </Field>
            <Field
              id="address"
              label="Full address"
              icon={<MapPin />}
              error={errors.address}
              className="sm:col-span-2"
            >
              <textarea
                {...register("address")}
                {...describe("address")}
                rows={3}
                autoComplete="street-address"
                placeholder="House, road or village, thana"
                className={cn(fieldClass, "block py-3")}
              />
            </Field>
          </div>

          {noteOpen ? (
            <div className="mt-4">
              <label htmlFor="note" className="mb-1.5 block text-sm font-medium">
                Anything we should know?
              </label>
              <textarea
                {...register("note")}
                id="note"
                rows={2}
                maxLength={400}
                autoFocus
                className={cn(fieldClass, "block py-3 pl-3.5")}
              />
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setNoteOpen(true)}
              className="mt-4 flex min-h-11 cursor-pointer items-center gap-1.5 rounded-sm border border-dashed border-[#c9d3bd] px-4 text-sm outline-none hover:border-brand hover:text-brand focus-visible:ring-3 focus-visible:ring-ring"
            >
              <Plus aria-hidden="true" className="size-3.5" />
              Anything we should know?
            </button>
          )}

          <div className="mt-7">
            <StepTitle step={2}>Payment</StepTitle>
          </div>
          {/* The only method for now, so there is nothing to choose. */}
          <div className="mt-4 flex items-center gap-3.5 rounded-2xl border border-brand bg-accent/60 p-4">
            <span
              aria-hidden="true"
              className="size-5 shrink-0 rounded-full border-[6px] border-brand bg-white"
            />
            <div>
              <p className="font-semibold">Cash on delivery</p>
              <p className="text-sm text-muted-foreground">
                Check your order first, then pay
              </p>
            </div>
            <span className="ml-auto grid size-10 shrink-0 place-items-center rounded-full bg-white text-brand">
              <Banknote aria-hidden="true" className="size-5" />
            </span>
          </div>

          <div role="alert">
            {failed && (
              <p className="mt-4 rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">
                We could not place your order. Please check your connection and
                try again.
              </p>
            )}
          </div>

          {/* Stays at the bottom of the screen on phones while the form is in view. */}
          <div className="sticky bottom-0 z-10 -mx-4 mt-4 bg-card px-4 py-3 sm:static sm:mx-0 sm:px-0">
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex h-13 w-full cursor-pointer items-center justify-center gap-2 rounded-sm bg-brand font-bold text-white transition-colors outline-none hover:bg-brand-deep focus-visible:ring-3 focus-visible:ring-ring disabled:cursor-wait disabled:opacity-70"
            >
              <ShieldCheck aria-hidden="true" className="size-4.5" />
              {isSubmitting
                ? "Placing your order…"
                : `Place order${delivery === null ? "" : ` · ${formatPrice(subtotal + delivery)}`}`}
            </button>
          </div>
          {!ORDERS_ARE_LIVE && (
            <p className="mb-3 text-center text-sm text-[#8a4b08]">
              Test mode: orders are not sent to the shop yet.
            </p>
          )}

          <ul className="grid grid-cols-3 gap-2">
            {promises.map(({ icon: Icon, text }) => (
              <li
                key={text}
                className="flex flex-col items-center gap-1.5 rounded-xl bg-cream px-2 py-3 text-center text-xs text-muted-foreground"
              >
                <Icon aria-hidden="true" className="size-4.5 text-brand" />
                {text}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-center text-[13px] leading-relaxed text-muted-foreground">
            By placing an order you agree to our{" "}
            <Link href="/terms-and-conditions" className="underline">
              Terms
            </Link>
            ,{" "}
            <Link href="/refund-policy" className="underline">
              Refund
            </Link>{" "}
            &amp;{" "}
            <Link href="/privacy-policy" className="underline">
              Privacy Policy
            </Link>
            .
          </p>
        </form>
      </div>
    </>
  );
}
