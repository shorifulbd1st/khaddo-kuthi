import { ChevronDown, Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { WhatsAppIcon } from "@/components/layout/whatsapp-icon";
import { policyLinks } from "@/lib/navigation";
import { EMAIL, PHONE, PHONE_HREF, STREET_ADDRESS, whatsappHref } from "@/lib/site";

export type PolicySection = { id: string; title: string; body: ReactNode };

export function policyMetadata(
  path: string,
  title: string,
  description: string,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      siteName: "Khaddo Kuthi",
      title: `${title} | Khaddo Kuthi`,
      description,
      url: path,
      images: "/images/logo.png",
    },
  };
}

/** A highlighted note inside a section. */
export function Note({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-xl border-l-4 border-brand-lime bg-accent/60 px-4 py-3 font-medium text-brand-deep">
      {children}
    </p>
  );
}

function Contents({ sections }: { sections: PolicySection[] }) {
  return (
    <ol className="space-y-0.5 text-sm">
      {sections.map(({ id, title }, index) => (
        <li key={id}>
          <a
            href={`#${id}`}
            className="flex gap-2 rounded-sm py-1.5 text-muted-foreground outline-none hover:text-brand focus-visible:ring-3 focus-visible:ring-ring"
          >
            <span aria-hidden="true" className="w-5 shrink-0 tabular-nums">
              {index + 1}.
            </span>
            {title}
          </a>
        </li>
      ))}
    </ol>
  );
}

function ContactCard() {
  return (
    <aside
      aria-labelledby="contact-card"
      className="mt-10 rounded-card border bg-card p-5 shadow-card sm:p-6"
    >
      <h2 id="contact-card" className="text-xl font-bold text-brand-deep">
        Talk to Khaddo Kuthi
      </h2>
      <p className="mt-1 text-muted-foreground">
        Keep your order number handy and we can help faster.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <a
          href={whatsappHref()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 items-center gap-2 rounded-sm bg-brand px-5 font-semibold text-white outline-none hover:bg-brand-deep focus-visible:ring-3 focus-visible:ring-ring"
        >
          <WhatsAppIcon className="size-4.5" />
          Message on WhatsApp
        </a>
        <a
          href={PHONE_HREF}
          className="inline-flex h-12 items-center gap-2 rounded-sm border border-brand-deep px-5 font-semibold text-brand-deep outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring"
        >
          <Phone aria-hidden="true" className="size-4.5" />
          {PHONE}
        </a>
      </div>
      <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
        {EMAIL && (
          <li className="flex items-center gap-2">
            <Mail aria-hidden="true" className="size-4 shrink-0" />
            <a href={`mailto:${EMAIL}`} className="underline">
              {EMAIL}
            </a>
          </li>
        )}
        <li className="flex items-center gap-2">
          <MapPin aria-hidden="true" className="size-4 shrink-0" />
          {STREET_ADDRESS || "Bangladesh"}
        </li>
      </ul>
    </aside>
  );
}

export function PolicyPage({
  path,
  title,
  intro,
  sections,
}: {
  path: string;
  title: string;
  intro: string;
  sections: PolicySection[];
}) {
  return (
    <main className="page-container flex-1 pt-6 pb-16 sm:pb-20">
      <div className="mx-auto max-w-[800px] lg:grid lg:max-w-[1100px] lg:grid-cols-[240px_minmax(0,800px)] lg:justify-center lg:gap-x-12">
        <header className="lg:col-start-2">
          <h1 className="text-3xl font-bold text-brand-deep sm:text-4xl">
            {title}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Last updated: <time dateTime="2026-12-27">27 December 2026</time>
          </p>
          <p className="mt-4 leading-relaxed">{intro}</p>
        </header>

        <details className="group mt-5 rounded-2xl border bg-card px-4 lg:hidden">
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between font-semibold [&::-webkit-details-marker]:hidden">
            On this page
            <ChevronDown
              aria-hidden="true"
              className="size-4 transition-transform group-open:rotate-180"
            />
          </summary>
          <div className="pb-3">
            <Contents sections={sections} />
          </div>
        </details>

        <nav
          aria-label="On this page"
          className="hidden lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:block"
        >
          <div className="sticky top-[calc(var(--header-height)+1rem)] max-h-[calc(100dvh-var(--header-height)-2rem)] overflow-y-auto pr-1">
            <p className="mb-2 font-semibold text-brand-deep">On this page</p>
            <Contents sections={sections} />
          </div>
        </nav>

        <div className="mt-8 min-w-0 lg:col-start-2">
          {sections.map(({ id, title: heading, body }, index) => (
            <section
              key={id}
              id={id}
              aria-labelledby={`${id}-title`}
              className="border-t py-6 first:border-0 first:pt-0"
            >
              <h2
                id={`${id}-title`}
                className="mb-3 text-xl font-bold text-brand-deep sm:text-2xl"
              >
                {index + 1}. {heading}
              </h2>
              <div className="space-y-3 leading-7 [&_a]:text-brand [&_a]:underline [&_h3]:pt-1 [&_h3]:font-semibold [&_h3]:text-brand-deep [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5">
                {body}
              </div>
            </section>
          ))}

          <ContactCard />

          <p className="mt-6 flex flex-wrap gap-x-4 gap-y-1 text-sm">
            {policyLinks
              .filter(({ href }) => href !== path)
              .map(({ label, href }) => (
                <Link key={href} href={href} className="text-brand underline">
                  {label}
                </Link>
              ))}
          </p>
        </div>
      </div>
    </main>
  );
}
