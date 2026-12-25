import type { Metadata } from "next";
import Link from "next/link";
import { SHOP_PATH } from "@/lib/navigation";

export const metadata: Metadata = {
  title: "Checkout",
  robots: { index: false },
};

// Placeholder so "Buy now" has somewhere to go. Replaced in phase 5.
export default function CheckoutPage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-3 px-6 py-24 text-center">
      <h1 className="text-4xl font-bold text-brand-deep">Checkout</h1>
      <p className="text-muted-foreground">
        Checkout is coming soon. Your bag is saved on this device.
      </p>
      <Link
        href={SHOP_PATH}
        className="mt-2 flex h-11 items-center rounded-full bg-brand px-6 font-semibold text-white outline-none hover:bg-brand-deep focus-visible:ring-3 focus-visible:ring-ring"
      >
        Continue shopping
      </Link>
    </main>
  );
}
