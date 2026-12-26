"use client";

import { Plus } from "lucide-react";
import { useId, useState } from "react";
import { cn } from "@/lib/utils";

/** Questions that slide open and closed, one at a time. */
export function Accordion({
  items,
  firstOpen = false,
}: {
  items: { title: string; text: string }[];
  firstOpen?: boolean;
}) {
  const id = useId();
  const [openIndex, setOpenIndex] = useState(firstOpen ? 0 : -1);

  return (
    <div className="space-y-2">
      {items.map(({ title, text }, index) => {
        const open = index === openIndex;
        return (
          <div key={title} className="rounded-2xl border bg-card">
            <h3 className="font-sans tracking-normal">
              <button
                type="button"
                id={`${id}-button-${index}`}
                aria-expanded={open}
                aria-controls={`${id}-panel-${index}`}
                onClick={() => setOpenIndex(open ? -1 : index)}
                className="flex min-h-13 w-full cursor-pointer items-center justify-between gap-3 rounded-2xl px-4.5 py-2 text-left font-semibold outline-none focus-visible:ring-3 focus-visible:ring-ring"
              >
                {title}
                <Plus
                  aria-hidden="true"
                  className={cn(
                    "size-4 shrink-0 text-brand transition-transform duration-300 ease-out",
                    open && "rotate-45",
                  )}
                />
              </button>
            </h3>
            {/* Animating the grid row lets the height follow the text. */}
            <div
              id={`${id}-panel-${index}`}
              role="region"
              aria-labelledby={`${id}-button-${index}`}
              inert={!open}
              className={cn(
                "grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none",
                open ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="overflow-hidden">
                <p className="px-4.5 pt-1 pb-4.5 text-sm leading-relaxed text-muted-foreground">
                  {text}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
