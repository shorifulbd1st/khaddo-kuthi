"use client";

import { type ReactNode, useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

/** Marks the header as scrolled; `group-data-scrolled/header:` styles follow it. */
export function HeaderShell({ children }: { children: ReactNode }) {
  const scrolled = useSyncExternalStore(
    subscribe,
    () => window.scrollY > 24,
    () => false,
  );

  return (
    <header
      data-scrolled={scrolled || undefined}
      className="group/header sticky top-0 z-40 h-(--header-height) shrink-0 bg-brand transition-shadow duration-500 data-scrolled:shadow-[0_2px_12px_#123c1933]"
    >
      {children}
    </header>
  );
}
