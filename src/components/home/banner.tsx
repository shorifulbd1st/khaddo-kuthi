import { Leaf, ShieldCheck, Sprout, Truck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { SHOP_PATH } from "@/lib/navigation";

const badges = [
  { icon: Leaf, text: "Natural Goodness" },
  { icon: ShieldCheck, text: "Trusted Quality" },
  { icon: Sprout, text: "Farm Fresh" },
  { icon: Truck, text: "Home Delivery" },
];

export function Banner() {
  return (
    <section className="page-container pt-4 sm:pt-6">
      <h1 className="sr-only">Khaddo Kuthi: Goodness from Our Land</h1>
      <Link
        href={SHOP_PATH}
        aria-label="Shop all products"
        className="mx-auto block w-full max-w-full lg:w-[80vw] overflow-hidden rounded-card shadow-card outline-none focus-visible:ring-3 focus-visible:ring-ring sm:rounded-[28px]"
      >
        {/* Cropped from the top only, so the badges below cover just the table edge. */}
        <Image
          src="/images/banner.webp"
          alt="Honey, ghee, mustard oil, jaggery, rice and spices on a table beside a green rice field"
          width={1672}
          height={941}
          preload
          sizes="(min-width: 1600px) 1280px, (min-width: 64rem) 80vw, 100vw"
          className="aspect-video h-auto w-full object-cover object-bottom sm:aspect-2/1 lg:aspect-[64/29]"
        />
      </Link>
      <ul className="relative mx-auto -mt-4 grid max-w-md grid-cols-2 gap-y-2 rounded-card border bg-[#f5f8e5] px-2 py-3 shadow-card sm:-mt-7 md:max-w-none md:grid-cols-4 lg:w-[74vw] lg:max-w-[92%]">
        {badges.map(({ icon: Icon, text }) => (
          <li
            key={text}
            className="flex items-center justify-center gap-2 text-center text-[13px] font-semibold text-brand-deep even:border-l sm:text-sm md:min-h-10 md:border-l md:first:border-l-0"
          >
            <Icon
              aria-hidden="true"
              strokeWidth={1.7}
              className="size-5.5 shrink-0 text-[#4d9224] sm:size-6"
            />
            {text}
          </li>
        ))}
      </ul>
    </section>
  );
}
