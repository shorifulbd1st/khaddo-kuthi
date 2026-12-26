import type { Metadata } from "next";
import { OrderSuccess } from "@/components/checkout/order-success";

export const metadata: Metadata = {
  title: "Your order",
  robots: { index: false },
};

export default function OrderSuccessPage() {
  return (
    <main className="page-container flex-1 pt-10 pb-16 sm:pt-14 sm:pb-20">
      <div className="mx-auto max-w-lg">
        <OrderSuccess />
      </div>
    </main>
  );
}
