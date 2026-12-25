import type { Metadata } from "next";
import { Checkout } from "@/components/checkout/checkout";
import { getProducts } from "@/lib/api/products";

export const metadata: Metadata = {
  title: "Checkout",
  robots: { index: false },
};

export default async function CheckoutPage() {
  return (
    <main className="mx-auto w-full max-w-[1120px] flex-1 px-3.5 pt-4 pb-16 min-[380px]:px-4.5 sm:px-8">
      <h1 className="sr-only">Checkout</h1>
      <Checkout products={await getProducts()} />
    </main>
  );
}
