import Image from "next/image";
import { Accordion } from "@/components/ui/accordion";
import { Section, SectionHeading } from "./section";

const questions = [
  {
    title: "How long does delivery take?",
    text: "Delivery timing depends on your location. The confirmed delivery schedule will be provided when the store launches.",
  },
  {
    title: "Where do you source your products from?",
    text: "Our concept is inspired by Bangladesh’s local farming and food traditions. Verified supplier and origin details will be listed with each product.",
  },
  {
    title: "How are the products packaged?",
    text: "Packaging and storage instructions are shown on the individual product pages.",
  },
  {
    title: "Do you use preservatives or artificial additives?",
    text: "Check each product’s verified ingredient list for specific information about ingredients and additives.",
  },
  {
    title: "What payment options are available?",
    text: "Cash on delivery. You pay when your order arrives.",
  },
];

export function Faq() {
  return (
    <Section
      id="faq"
      // Runs under the footer's rounded corners.
      className="isolate -mb-7 overflow-hidden pb-24 sm:-mb-10.5 sm:pb-28 lg:pb-32"
      backdrop={
        <>
          {/* Rice field that fades up into the page colour. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-64 mask-t-from-20% mask-t-to-100% opacity-45 sm:h-80"
          >
            <Image
              src="/images/field.webp"
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-[center_63%]"
            />
          </div>
          <Image
            src="/images/branch.webp"
            alt=""
            width={600}
            height={300}
            sizes="200px"
            className="pointer-events-none absolute -z-10 top-8 -left-14 h-auto w-24 -rotate-15 opacity-80 sm:w-50"
          />
          <Image
            src="/images/branch.webp"
            alt=""
            width={600}
            height={300}
            sizes="200px"
            className="pointer-events-none absolute -z-10 top-12 -right-14 h-auto w-24 -scale-x-100 rotate-15 opacity-80 sm:w-50"
          />
        </>
      }
    >
      <SectionHeading
        title="Frequently Asked Questions"
        text="Have questions? We’re here to help."
      />
      <div className="relative mx-auto max-w-3xl">
        <Accordion name="faq" items={questions} />
      </div>
    </Section>
  );
}
