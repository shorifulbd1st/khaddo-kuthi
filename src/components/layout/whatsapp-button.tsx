"use client";

import { MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { CHECKOUT_PATH } from "@/lib/navigation";
import { whatsappHref } from "@/lib/site";

export function WhatsAppButton() {
  // Checkout has its own bar in this corner on phones.
  if (usePathname() === CHECKOUT_PATH) return null;

  return (
    <a
      href={whatsappHref()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      data-floating-chat
      className="fixed right-4 bottom-4 z-30 grid size-13 place-items-center rounded-full bg-brand-deep text-white shadow-[0_6px_20px_#123c1955] transition-[bottom,background-color] outline-none hover:bg-brand focus-visible:ring-3 focus-visible:ring-ring sm:right-5 sm:bottom-5"
    >
      <MessageCircle aria-hidden="true" className="size-6" />
    </a>
  );
}
