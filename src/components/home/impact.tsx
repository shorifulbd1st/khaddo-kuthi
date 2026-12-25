import { FlaskConical, HeartPulse, Recycle, Tractor } from "lucide-react";
import { Section, SectionHeading } from "./section";

const cards = [
  {
    icon: FlaskConical,
    title: "Natural Ingredients",
    text: "Celebrating simple food and its natural goodness.",
  },
  {
    icon: Tractor,
    title: "Supporting Farmers",
    text: "Valuing local producers and their traditions.",
  },
  {
    icon: Recycle,
    title: "Mindful Sourcing",
    text: "Making thoughtful choices with respect for nature.",
  },
  {
    icon: HeartPulse,
    title: "Better Family Meals",
    text: "Wholesome ingredients for everyday cooking.",
  },
];

export function Impact() {
  return (
    <Section id="impact">
      <SectionHeading
        title="Our Impact"
        text="Our vision for healthier families, stronger communities and a greener tomorrow."
      />
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {cards.map(({ icon: Icon, title, text }) => (
          <li
            key={title}
            className="rounded-card border bg-linear-150 from-[#fdfdf8] to-[#eff4e1] px-3 py-5 text-center shadow-card sm:p-6"
          >
            <Icon
              aria-hidden="true"
              strokeWidth={1.4}
              className="mx-auto size-10 text-[#579918] sm:size-12"
            />
            <h3 className="mt-2.5 font-sans font-bold text-brand-deep sm:text-lg">
              {title}
            </h3>
            <p className="mx-auto mt-1 max-w-52 text-[13px] leading-snug text-muted-foreground sm:text-sm">
              {text}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
