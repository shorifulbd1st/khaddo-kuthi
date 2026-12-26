"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";

const arrowClass =
  "absolute top-[38%] z-20 hidden size-11 cursor-pointer place-items-center rounded-full border bg-white text-brand-deep shadow-card transition outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring disabled:invisible lg:grid";

const AUTO_PLAY_MS = 3500;

const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Distance from one item to the next. */
function stepOf(list: HTMLUListElement) {
  const [first, second] = Array.from(list.children) as HTMLElement[];
  return second ? second.offsetLeft - first.offsetLeft : list.clientWidth;
}

/** Swipes natively; the arrows are for desktop. Children are list items. */
export function Carousel({
  label,
  itemName = "products",
  autoPlay = false,
  dots = false,
  children,
}: {
  label: string;
  itemName?: string;
  autoPlay?: boolean;
  dots?: boolean;
  children: ReactNode;
}) {
  const ref = useRef<HTMLUListElement>(null);
  // Auto play waits while someone is pointing at, touching or tabbing through it.
  const hovered = useRef(false);
  const touchedAt = useRef(0);
  const [edges, setEdges] = useState({ start: true, end: false });
  const [page, setPage] = useState({ index: 0, count: 1 });

  useEffect(() => {
    const list = ref.current;
    if (!list) return;
    const update = () => {
      const max = list.scrollWidth - list.clientWidth;
      const start = list.scrollLeft <= 2;
      const end = list.scrollLeft >= max - 2;
      setEdges({ start, end });
      const step = stepOf(list);
      const count = max > 2 ? Math.ceil(max / step - 0.05) + 1 : 1;
      const index = end
        ? count - 1
        : Math.min(count - 1, Math.round(list.scrollLeft / step));
      setPage({ index, count });
    };
    const resize = new ResizeObserver(update);
    resize.observe(list);
    list.addEventListener("scroll", update, { passive: true });
    return () => {
      resize.disconnect();
      list.removeEventListener("scroll", update);
    };
  }, []);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(() => {
      const list = ref.current;
      if (
        !list ||
        reducedMotion() ||
        hovered.current ||
        Date.now() - touchedAt.current < AUTO_PLAY_MS ||
        list.parentElement?.querySelector(":focus-visible")
      )
        return;
      const atEnd = list.scrollLeft >= list.scrollWidth - list.clientWidth - 2;
      // Back to the first item after the last one.
      list.scrollTo({
        left: atEnd ? 0 : list.scrollLeft + stepOf(list),
        behavior: "smooth",
      });
    }, AUTO_PLAY_MS);
    return () => clearInterval(timer);
  }, [autoPlay]);

  function scrollTo(left: number) {
    ref.current?.scrollTo({
      left,
      behavior: reducedMotion() ? "auto" : "smooth",
    });
  }

  function move(direction: 1 | -1) {
    const list = ref.current;
    if (list) scrollTo(list.scrollLeft + direction * list.clientWidth * 0.8);
  }

  const touch = () => {
    touchedAt.current = Date.now();
  };

  return (
    <div
      className="relative"
      onPointerEnter={(event) => {
        hovered.current = event.pointerType === "mouse";
      }}
      onPointerLeave={() => {
        hovered.current = false;
      }}
      onPointerDown={touch}
      onTouchMove={touch}
      onTouchEnd={touch}
    >
      <button
        type="button"
        aria-label={`Previous ${itemName}`}
        disabled={edges.start}
        onClick={() => move(-1)}
        className={`${arrowClass} -left-5`}
      >
        <ChevronLeft className="size-5" />
      </button>
      <ul
        ref={ref}
        aria-label={label}
        className="flex snap-x [scrollbar-width:none] gap-3 overflow-x-auto pt-1 pb-4 max-lg:page-bleed sm:gap-4"
      >
        {children}
      </ul>
      <button
        type="button"
        aria-label={`Next ${itemName}`}
        disabled={edges.end}
        onClick={() => move(1)}
        className={`${arrowClass} -right-5`}
      >
        <ChevronRight className="size-5" />
      </button>
      {dots && page.count > 1 && (
        <div className="flex justify-center gap-1">
          {Array.from({ length: page.count }, (_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Go to slide ${index + 1}`}
              aria-current={index === page.index || undefined}
              onClick={() => {
                const list = ref.current;
                if (list) scrollTo(index * stepOf(list));
              }}
              className="group grid h-8 min-w-6 cursor-pointer place-items-center rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring"
            >
              <span className="h-2 w-2 rounded-full bg-[#c5d9ad] transition-all group-aria-[current]:w-6 group-aria-[current]:bg-brand" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
