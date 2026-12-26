import type { Metadata } from "next";
import { Checkout } from "@/components/checkout/checkout";
import { getProducts } from "@/lib/api/products";

export const metadata: Metadata = {
  title: "Checkout",
  robots: { index: false },
};

export default async function CheckoutPage() {
  return (
    <main className="page-container flex-1 pt-6 pb-16 sm:pb-20">
      <h1 className="sr-only">Checkout</h1>
      <Checkout products={await getProducts()} />
    </main>
  );
}
