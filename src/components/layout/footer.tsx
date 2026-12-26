import { ChevronRight, MapPin, MessageCircle, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { getCategories } from "@/lib/api/categories";
import { categoryHref, navLinks } from "@/lib/navigation";
import { PHONE, PHONE_HREF, whatsappHref } from "@/lib/site";
import { Logo } from "./logo";
import { NewsletterForm } from "./newsletter-form";
import { PolicyNotice } from "./policy-notice";
import { SocialIcons } from "./social-icons";

const policies = ["Privacy Policy", "Terms of Service", "Refund Policy"];

async function getYear() {
  "use cache";
  return new Date().getFullYear();
}

function FooterLinks({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <nav aria-label={title}>
      <h2 className="mb-2 text-xl font-semibold">{title}</h2>
      <ul>
        {links.map(({ label, href }) => (
          <li key={href}>
            <Link
              href={href}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-sm text-[#edf6e6] transition-colors outline-none hover:text-[#b1dd43] focus-visible:ring-3 focus-visible:ring-ring"
            >
              <ChevronRight aria-hidden="true" className="size-3.5 shrink-0" />
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export async function Footer() {
  const [categories, year] = await Promise.all([getCategories(), getYear()]);

  return (
    <footer
      id="contact"
      className="relative isolate overflow-hidden rounded-t-[28px] bg-linear-135 from-[#28620e] via-[#154d13] via-55% to-[#103c17] text-sm text-white sm:rounded-t-[42px]"
    >
      <Image
        src="/images/sprig.webp"
        alt=""
        width={600}
        height={314}
        sizes="210px"
        className="pointer-events-none absolute -bottom-16 -left-16 -z-10 w-32 sm:w-52"
      />
      <Image
        src="/images/corner.webp"
        alt=""
        width={538}
        height={600}
        sizes="190px"
        className="pointer-events-none absolute -right-14 -bottom-16 -z-10 w-32 -scale-x-100 sm:w-48"
      />

      <div className="page-container pt-9 sm:pt-12">
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 pb-8 md:gap-x-8 lg:grid-cols-[1.25fr_.8fr_.9fr_1.4fr]">
          <div className="col-span-2 md:col-span-1">
            <Logo className="text-white" />
            <p className="mt-3 max-w-sm leading-relaxed text-[#edf6e6]">
              Natural food inspired by Bangladesh. Bringing the goodness of our
              land to your table, with care for people and nature.
            </p>
            <div className="mt-4">
              <SocialIcons />
            </div>
          </div>

          <FooterLinks title="Quick Links" links={navLinks} />
          <FooterLinks
            title="Categories"
            links={categories.map(({ slug, name }) => ({
              label: name,
              href: categoryHref(slug),
            }))}
          />

          <div className="col-span-2 md:col-span-1">
            <h2 className="mb-2 text-xl font-semibold">Stay Connected</h2>
            <p className="mb-3 leading-relaxed text-[#edf6e6]">
              Get updates on new products, special offers and natural food tips.
            </p>
            <NewsletterForm />
            <ul className="mt-4 text-[#edf6e6]">
              <li>
                <a
                  href={PHONE_HREF}
                  className="inline-flex min-h-9 items-center gap-2 rounded-sm outline-none hover:text-[#b1dd43] focus-visible:ring-3 focus-visible:ring-ring"
                >
                  <Phone aria-hidden="true" className="size-4 shrink-0" />
                  {PHONE}
                </a>
              </li>
              <li>
                <a
                  href={whatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 items-center gap-2 rounded-sm outline-none hover:text-[#b1dd43] focus-visible:ring-3 focus-visible:ring-ring"
                >
                  <MessageCircle
                    aria-hidden="true"
                    className="size-4 shrink-0"
                  />
                  WhatsApp
                </a>
              </li>
              <li className="flex min-h-9 items-center gap-2">
                <MapPin aria-hidden="true" className="size-4 shrink-0" />
                Bangladesh
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center gap-x-6 gap-y-1 border-t border-white/20 pt-3 pb-20 text-center text-xs text-[#e8f1e2] md:flex-row md:justify-between md:pr-16 md:pb-3 min-[90rem]:pr-0">
          <p>© {year} Khaddo Kuthi. All rights reserved.</p>
          <ul className="flex flex-wrap justify-center gap-x-4">
            {policies.map((policy) => (
              <li key={policy}>
                <PolicyNotice
                  policy={policy}
                  className="min-h-9 hover:text-[#b1dd43]"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
