import type { Metadata } from "next";
import { TrackOrder } from "@/components/checkout/track-order";

export const metadata: Metadata = {
  title: "Track your order",
  description: "Ask for the latest news about your Khaddo Kuthi order.",
};

export default function TrackOrderPage() {
  return (
    <main className="page-container flex-1 pt-10 pb-16 sm:pt-14 sm:pb-20">
      <div className="mx-auto max-w-lg">
        <TrackOrder />
      </div>
    </main>
  );
}
