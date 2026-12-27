"use client";

import { usePathname } from "next/navigation";
import { CHECKOUT_PATH } from "@/lib/navigation";
import { whatsappHref } from "@/lib/site";
import { WhatsAppIcon } from "./whatsapp-icon";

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
      className="group fixed right-4 bottom-4 z-30 size-13 rounded-full outline-none transition-[bottom] focus-visible:ring-3 focus-visible:ring-ring sm:right-5 sm:bottom-5"
    >
      {/* Lifts like the footer social icons, while the link itself stays still. */}
      <span className="grid size-full place-items-center rounded-full border-2 border-white bg-[#25d366] text-white shadow-[0_6px_20px_#0000004d] transition duration-300 ease-out group-hover:bg-[#1ebe5b] group-hover:shadow-[0_10px_24px_#00000066] motion-safe:group-hover:-translate-y-1">
        <WhatsAppIcon className="size-7" />
      </span>
    </a>
  );
}
