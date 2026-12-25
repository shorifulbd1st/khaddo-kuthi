import { ArrowRight, Leaf } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Section({
  id,
  className,
  children,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn("relative py-9 sm:py-12 lg:py-14", className)}
    >
      <div className="reveal mx-auto max-w-[1344px] px-3.5 min-[380px]:px-4.5 sm:px-8">
        {children}
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  link,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  link?: { label: string; href: string };
}) {
  return (
    <div className="relative mb-6 text-center sm:mb-8">
      {eyebrow && (
        <p className="mb-1.5 flex items-center justify-center gap-2.5 text-sm font-semibold text-brand">
          <Leaf aria-hidden="true" className="size-4 text-[#76ad29]" />
          {eyebrow}
          <Leaf
            aria-hidden="true"
            className="size-4 -scale-x-100 text-[#76ad29]"
          />
        </p>
      )}
      <h2 className="text-3xl font-bold text-balance text-brand-deep sm:text-4xl lg:text-[42px]">
        {title}
      </h2>
      {text && (
        <p className="mx-auto mt-2 max-w-xl text-muted-foreground">{text}</p>
      )}
      {link && (
        <Link
          href={link.href}
          className="mt-2 inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2 font-semibold text-brand outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring lg:absolute lg:right-0 lg:bottom-0 lg:mt-0"
        >
          {link.label}
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      )}
    </div>
  );
}
