import { Leaf } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const leafClass = "size-5 shrink-0 text-[#76ad29] sm:size-6";

export function Section({
  id,
  className,
  backdrop,
  children,
}: {
  id?: string;
  className?: string;
  /** Decoration that spans the full width of the page. */
  backdrop?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn("relative py-8 sm:py-10 lg:py-12", className)}
    >
      {backdrop}
      <div className="reveal page-container">
        {children}
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="relative mb-6 text-center sm:mb-8">
      {eyebrow && (
        <p className="mb-1 flex items-center justify-center gap-2 text-[15px] font-semibold text-[#377c1b] before:h-px before:w-6 before:bg-[#a9c68e] after:h-px after:w-6 after:bg-[#a9c68e] sm:gap-3 sm:text-base sm:before:w-12 sm:after:w-12">
          <Leaf aria-hidden="true" className={leafClass} />
          {eyebrow}
          <Leaf aria-hidden="true" className={leafClass} />
        </p>
      )}
      <h2 className="text-3xl font-semibold text-balance text-brand-deep sm:text-4xl lg:text-[40px]">
        {title}
      </h2>
      {text && (
        <p className="mx-auto mt-2 max-w-xl text-muted-foreground">{text}</p>
      )}
    </div>
  );
}
