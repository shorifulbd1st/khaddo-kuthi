import { ArrowRight, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { SHOP_PATH } from "@/lib/navigation";
import { PHONE_HREF, whatsappHref } from "@/lib/site";
import { Section } from "./section";
import { WhatsAppIcon } from "@/components/layout/whatsapp-icon";

const pill =
  "flex h-12 items-center justify-center gap-2 rounded-full px-5.5 text-[15px] font-semibold transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring";
const outline = "border border-white/50 text-white hover:bg-white/15";

export function CtaBand() {
  return (
    <Section>
      <div className="relative isolate overflow-hidden rounded-[28px] bg-brand-deep px-5 py-10 text-center text-white sm:px-10 lg:flex lg:items-center lg:justify-between lg:gap-8 lg:px-24 lg:text-left">
        <Image
          src="/images/field.webp"
          alt=""
          fill
          sizes="(min-width: 1344px) 1280px, 96vw"
          className="-z-10 object-cover object-[center_66%] opacity-20"
        />
        <Image
          src="/images/corner.webp"
          alt=""
          width={538}
          height={600}
          sizes="170px"
          className="pointer-events-none absolute -top-7 -left-12 -z-10 w-28 rotate-15 sm:w-42"
        />
        <Image
          src="/images/branch.webp"
          alt=""
          width={600}
          height={300}
          sizes="170px"
          className="pointer-events-none absolute -right-10 -bottom-9 -z-10 h-auto w-28 -scale-x-100 rotate-15 sm:w-42"
        />
        <div>
          <h2 className="text-3xl font-bold text-balance sm:text-4xl">
            Not sure what to order?
          </h2>
          <p className="mt-2 text-[#e6f1dc]">
            Call or message us and we will help you choose. You pay when it arrives.
          </p>
        </div>
        <div className="mx-auto mt-6 grid max-w-sm gap-2.5 sm:flex sm:max-w-none sm:justify-center lg:mx-0 lg:mt-0 lg:shrink-0">
          <Link
            href={SHOP_PATH}
            className={`${pill} bg-[#f8fae8] text-brand-deep hover:bg-white`}
          >
            Start Shopping
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
          <a href={PHONE_HREF} className={`${pill} ${outline}`}>
            <Phone aria-hidden="true" className="size-4" />
            Call us
          </a>
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className={`${pill} ${outline}`}
          >
            <WhatsAppIcon className="size-4" />
            WhatsApp
          </a>
        </div>
      </div>
    </Section>
  );
}
