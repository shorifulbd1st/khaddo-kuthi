import { Carousel } from "./carousel";
import { Section, SectionHeading } from "./section";

// SAMPLE REVIEWS from the design mockup. Replace with real ones before launch,
// and only then remove the "Sample review" label.
const reviews = [
  {
    initials: "TH",
    name: "Tanvir H.",
    text: "The rice is aromatic and fresh. It feels good to have such familiar flavors for my family.",
  },
  {
    initials: "NJ",
    name: "Nusrat J.",
    text: "The mustard oil has that traditional aroma that reminds me of home cooking.",
  },
  {
    initials: "RR",
    name: "Rafiq R.",
    text: "A spoonful of honey is a lovely addition to my morning tea. Really enjoyed it.",
  },
  {
    initials: "SA",
    name: "Sadia A.",
    text: "The ghee smells wonderful. Just a little on warm rice makes the whole meal special.",
  },
  {
    initials: "MK",
    name: "Mahmud K.",
    text: "The lentils cooked quickly and tasted great. A handy staple to keep at home.",
  },
];

export function Testimonials() {
  return (
    <Section id="testimonials">
      <SectionHeading
        title="What Our Customers Say"
        text="What a little natural goodness can mean to everyday life."
      />
      <Carousel label="Customer reviews" itemName="reviews" autoPlay dots>
        {reviews.map(({ initials, name, text }) => (
          <li
            key={name}
            className="flex w-[85%] shrink-0 snap-start flex-col rounded-card bg-card p-6 ring-1 ring-[#123c190f] ring-inset sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-2rem)/3)]"
          >
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="grid size-12 shrink-0 place-items-center rounded-full bg-linear-135 from-[#edf1da] to-[#c5d9ad] font-bold text-[#42642b]"
              >
                {initials}
              </span>
              <div>
                <p className="font-bold">{name}</p>
                <p
                  role="img"
                  aria-label="5 out of 5 stars"
                  className="text-[#b97a00]"
                >
                  ★★★★★
                </p>
              </div>
            </div>
            <blockquote className="mt-3 mb-3 leading-relaxed text-muted-foreground italic">
              “{text}”
            </blockquote>
            <p className="mt-auto text-xs text-muted-foreground">
              Sample review
            </p>
          </li>
        ))}
      </Carousel>
    </Section>
  );
}
