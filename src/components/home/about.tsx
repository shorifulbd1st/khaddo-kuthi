import { ArrowRight, Award, Leaf, Tractor } from "lucide-react";
import Image from "next/image";
import { Section } from "./section";

const features = [
  {
    icon: Leaf,
    title: "Nature & Freshness",
    text: "Simple ingredients, inspired by nature.",
  },
  {
    icon: Tractor,
    title: "Local Farmers",
    text: "Celebrating Bangladesh’s farming heritage.",
  },
  {
    icon: Award,
    title: "Quality First",
    text: "Care for taste, freshness and quality.",
  },
];

export function About() {
  return (
    <Section id="about">
      <div className="grid items-center gap-6 md:grid-cols-2 lg:grid-cols-[1.35fr_1fr_.8fr] lg:gap-8">
        <Image
          src="/images/field.webp"
          alt="Green rice fields and a traditional rural house in Bangladesh"
          width={900}
          height={600}
          sizes="(min-width: 1024px) 540px, (min-width: 768px) 46vw, 94vw"
          className="h-60 w-full rounded-card object-cover sm:h-72"
        />
        <div className="text-center md:text-left">
          <p className="mb-1.5 font-semibold text-brand">About Khaddo Kuthi</p>
          <h2 className="text-3xl font-bold text-brand-deep sm:text-4xl">
            Rooted in Nature,
            <br />
            Built on Trust.
          </h2>
          <p className="mt-3 mb-4 leading-relaxed text-muted-foreground">
            Inspired by the fertile lands and food traditions of Bangladesh,
            Khaddo Kuthi brings familiar, natural ingredients to everyday meals.
            We celebrate the people, places and care behind the food we enjoy.
          </p>
          <a
            href="#impact"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-brand px-5 text-sm font-semibold text-white transition-colors outline-none hover:bg-brand-deep focus-visible:ring-3 focus-visible:ring-ring"
          >
            Learn More About Us
            <ArrowRight aria-hidden="true" className="size-4" />
          </a>
        </div>
        <ul className="grid gap-2.5 md:col-span-2 md:grid-cols-3 lg:col-span-1 lg:grid-cols-1">
          {features.map(({ icon: Icon, title, text }) => (
            <li
              key={title}
              className="flex items-center gap-3 rounded-[18px] border bg-linear-120 from-[#fbfcf4] to-[#edf4df] p-3.5"
            >
              <Icon
                aria-hidden="true"
                strokeWidth={1.6}
                className="size-8 shrink-0 text-[#55951c]"
              />
              <div>
                <h3 className="font-sans text-sm font-bold">{title}</h3>
                <p className="mt-0.5 text-[13px] leading-snug text-muted-foreground">
                  {text}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
