import type { Metadata } from "next";
import { OrderSuccess } from "@/components/checkout/order-success";

export const metadata: Metadata = {
  title: "Your order",
  robots: { index: false },
};

export default function OrderSuccessPage() {
  return (
    <main className="mx-auto w-full max-w-xl flex-1 px-3.5 py-10 min-[380px]:px-4.5 sm:py-14">
      <OrderSuccess />
    </main>
  );
}
