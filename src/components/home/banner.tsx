import { Leaf, ShieldCheck, Sprout, Truck } from "lucide-react";
import { BannerSlider } from "./banner-slider";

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
      <BannerSlider />
      <ul className="relative mx-auto -mt-4 grid max-w-md grid-cols-2 gap-y-2 rounded-card border bg-[#f5f8e5] px-2 py-3 shadow-card sm:-mt-7 md:max-w-none md:grid-cols-4 lg:max-w-[92%]">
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
