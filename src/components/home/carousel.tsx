"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";

const arrowClass =
  "absolute top-[38%] z-20 hidden size-11 cursor-pointer place-items-center rounded-full border bg-white text-brand-deep shadow-card transition outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring disabled:invisible lg:grid";

/** Swipes natively; the arrows are for desktop. Children are list items. */
export function Carousel({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const list = ref.current;
    if (!list) return;
    const update = () =>
      setEdges({
        start: list.scrollLeft <= 2,
        end: list.scrollLeft >= list.scrollWidth - list.clientWidth - 2,
      });
    const resize = new ResizeObserver(update);
    resize.observe(list);
    list.addEventListener("scroll", update, { passive: true });
    return () => {
      resize.disconnect();
      list.removeEventListener("scroll", update);
    };
  }, []);

  function move(direction: 1 | -1) {
    const list = ref.current;
    list?.scrollBy({
      left: direction * list.clientWidth * 0.8,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }

  return (
    <div className="relative">
      <button
        type="button"
        aria-label="Previous products"
        disabled={edges.start}
        onClick={() => move(-1)}
        className={`${arrowClass} -left-5`}
      >
        <ChevronLeft className="size-5" />
      </button>
      <ul
        ref={ref}
        aria-label={label}
        className="-mx-3.5 flex snap-x scroll-px-3.5 [scrollbar-width:none] gap-3 overflow-x-auto px-3.5 pt-1 pb-4 min-[380px]:-mx-4.5 min-[380px]:scroll-px-4.5 min-[380px]:px-4.5 sm:-mx-8 sm:scroll-px-8 sm:gap-4 sm:px-8 lg:mx-0 lg:scroll-px-0 lg:px-0"
      >
        {children}
      </ul>
      <button
        type="button"
        aria-label="Next products"
        disabled={edges.end}
        onClick={() => move(1)}
        className={`${arrowClass} -right-5`}
      >
        <ChevronRight className="size-5" />
      </button>
    </div>
  );
}
