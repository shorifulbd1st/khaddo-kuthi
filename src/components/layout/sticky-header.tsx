"use client";

import { type ReactNode, useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function StickyHeader({ children }: { children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 10);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    // The negative offset lets the top padding scroll away, so the bar is slimmer once stuck.
    <header className="sticky -top-2.5 z-40 h-(--header-height) shrink-0 sm:-top-4">
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 border-b bg-background/85 opacity-0 shadow-card backdrop-blur-md transition-opacity duration-200",
          scrolled && "opacity-100",
        )}
      />
      {children}
    </header>
  );
}
