import Image from "next/image";
import { Carousel } from "./carousel";
import { Section, SectionHeading } from "./section";

// SAMPLE REVIEWS from the design mockup. Replace with real ones before launch,
// and only then remove the "Sample review" label.
// The avatars are illustrations. Use a real photo only with that customer's permission.
const reviews = [
  {
    avatar: "/images/avatars/tanvir.svg",
    name: "Tanvir H.",
    text: "The rice is aromatic and fresh. It feels good to have such familiar flavors for my family.",
  },
  {
    avatar: "/images/avatars/nusrat.svg",
    name: "Nusrat J.",
    text: "The mustard oil has that traditional aroma that reminds me of home cooking.",
  },
  {
    avatar: "/images/avatars/rafiq.svg",
    name: "Rafiq R.",
    text: "A spoonful of honey is a lovely addition to my morning tea. Really enjoyed it.",
  },
  {
    avatar: "/images/avatars/sadia.svg",
    name: "Sadia A.",
    text: "The ghee smells wonderful. Just a little on warm rice makes the whole meal special.",
  },
  {
    avatar: "/images/avatars/mahmud.svg",
    name: "Mahmud K.",
    text: "The lentils cooked quickly and tasted great. A handy staple to keep at home.",
  },
];

export function Testimonials() {
  return (
    <Section id="testimonials">
      <SectionHeading
        title="What Our Customers Say"
      />
      <Carousel label="Customer reviews" itemName="reviews" autoPlay dots>
        {reviews.map(({ avatar, name, text }) => (
          <li
            key={name}
            className="flex w-[85%] shrink-0 snap-start flex-col rounded-card bg-card p-6 ring-1 ring-[#123c190f] ring-inset sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-2rem)/3)]"
          >
            <div className="flex items-center gap-3">
              <Image
                src={avatar}
                alt=""
                width={56}
                height={56}
                className="size-14 shrink-0 rounded-full ring-2 ring-[#c5d9ad]"
              />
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
