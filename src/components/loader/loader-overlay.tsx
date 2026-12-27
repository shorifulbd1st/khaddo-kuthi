"use client";

import { usePathname } from "next/navigation";
import { type ReactNode, useEffect, useState } from "react";

/** Longest time the loader may stay. globals.css repeats it for pages without scripts. */
const MAX_MS = 4000;
/** A page change quicker than this never shows the loader. */
const ROUTE_DELAY_MS = 300;

export function LoaderOverlay({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [loaded, setLoaded] = useState(false);
  /** The page being left, while the next one is slow to appear. */
  const [leaving, setLeaving] = useState<string | null>(null);
  const routing = leaving === pathname;

  useEffect(() => {
    const finish = () => setLoaded(true);
    // Counted from the start of the page load, not from when scripts arrived.
    const timeout = setTimeout(finish, Math.max(0, MAX_MS - performance.now()));
    const ready = document.readyState === "complete" ? setTimeout(finish) : null;
    window.addEventListener("load", finish, { once: true });
    return () => {
      clearTimeout(timeout);
      if (ready) clearTimeout(ready);
      window.removeEventListener("load", finish);
    };
  }, []);

  useEffect(() => {
    let delay: ReturnType<typeof setTimeout>;
    let limit: ReturnType<typeof setTimeout>;

    function onClick(event: MouseEvent) {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
        return;
      const link = (event.target as Element).closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;
      if ((link.target && link.target !== "_self") || link.hasAttribute("download")) return;
      const url = new URL(link.href);
      // Links within the page, to its filters or to other sites are not page changes.
      if (url.origin !== location.origin || url.pathname === pathname) return;
      clearTimeout(delay);
      clearTimeout(limit);
      delay = setTimeout(() => {
        setLeaving(pathname);
        limit = setTimeout(() => setLeaving(null), MAX_MS);
      }, ROUTE_DELAY_MS);
    }

    // Capture phase: next/link cancels the click before it bubbles up.
    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      clearTimeout(delay);
      clearTimeout(limit);
      setLeaving(null);
    };
  }, [pathname]);

  const visible = !loaded || routing;

  useEffect(() => {
    if (!visible) return;
    const root = document.documentElement;
    // Keeps the scrollbar's space, so the page under the loader does not jump.
    if (window.innerWidth > root.clientWidth) root.style.scrollbarGutter = "stable";
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = "";
      root.style.scrollbarGutter = "";
    };
  }, [visible]);

  return (
    <div
      aria-hidden={!visible}
      role="status"
      data-state={!loaded ? "boot" : routing ? "route" : "done"}
      className="brand-loader"
    >
      {children}
    </div>
  );
}
