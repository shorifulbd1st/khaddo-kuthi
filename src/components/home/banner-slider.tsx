"use client";

import Image from "next/image";
import Link from "next/link";
import { type PointerEvent, useEffect, useRef, useState } from "react";
import { SHOP_PATH } from "@/lib/navigation";

// `position` keeps the products in view where a screen crops the photo.
const slides = [
  {
    src: "/images/banner.webp",
    alt: "Honey, ghee, mustard oil, jaggery, rice and spices on a table beside a green rice field",
    position: "object-[center_75%]",
  },
  {
    src: "/images/banner-2.webp",
    alt: "Rice, oil, honey, jaggery, lentils and spices on a table in a village",
    position: "object-right",
  },
  {
    src: "/images/banner-3.webp",
    alt: "Turmeric, chilli, cumin, cardamom and other spices in wooden bowls",
    position: "object-right",
  },
  {
    src: "/images/banner-4.webp",
    alt: "Bottles of cooking oil with mustard seeds, mustard flowers and coconut",
    position: "object-right",
  },
];

const AUTO_PLAY_MS = 4500;

const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Swipes natively, can be dragged with a mouse and moves on by itself. */
export function BannerSlider() {
  const ref = useRef<HTMLUListElement>(null);
  const paused = useRef(false);
  const touchedAt = useRef(0);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const dragged = useRef(false);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      const list = ref.current;
      if (
        !list ||
        reducedMotion() ||
        paused.current ||
        Date.now() - touchedAt.current < AUTO_PLAY_MS ||
        list.parentElement?.querySelector(":focus-visible")
      )
        return;
      const next = Math.round(list.scrollLeft / list.clientWidth) + 1;
      list.scrollTo({ left: next * list.clientWidth, behavior: "smooth" });
    }, AUTO_PLAY_MS);
    return () => clearInterval(timer);
  }, []);

  function handleScroll() {
    const list = ref.current;
    if (!list) return;
    // The extra last slide is a copy of the first, so this jump is not visible.
    if (!drag.current && list.scrollLeft >= slides.length * list.clientWidth - 1)
      list.scrollTo({ left: 0, behavior: "instant" });
    setCurrent(Math.round(list.scrollLeft / list.clientWidth) % slides.length);
  }

  // Touch already scrolls by itself, so only the mouse needs this.
  function startDrag(event: PointerEvent<HTMLUListElement>) {
    dragged.current = false;
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    drag.current = {
      x: event.clientX,
      left: event.currentTarget.scrollLeft,
      moved: false,
    };
  }

  function moveDrag(event: PointerEvent<HTMLUListElement>) {
    const list = event.currentTarget;
    const state = drag.current;
    if (!state) return;
    // The button was let go outside the slider before the drag began.
    if (event.buttons === 0) {
      drag.current = null;
      return;
    }
    const distance = event.clientX - state.x;
    if (!state.moved) {
      if (Math.abs(distance) < 6) return;
      state.moved = true;
      dragged.current = true;
      // Going back from the first slide continues from its copy at the end.
      if (distance > 0 && state.left < 1)
        state.left = slides.length * list.clientWidth;
      list.setPointerCapture(event.pointerId);
      list.style.scrollSnapType = "none";
    }
    list.scrollTo({ left: state.left - distance, behavior: "instant" });
  }

  function endDrag(event: PointerEvent<HTMLUListElement>) {
    const list = event.currentTarget;
    const state = drag.current;
    drag.current = null;
    if (!state?.moved) return;
    // A short pull is enough to change the slide.
    const from = Math.round(state.left / list.clientWidth);
    const pulled = (list.scrollLeft - state.left) / list.clientWidth;
    const step = Math.abs(pulled) > 0.12 ? Math.sign(pulled) : 0;
    const target = Math.max(0, Math.min(slides.length, from + step));
    show(target);
    // Snapping would cut the movement short, so it comes back afterwards.
    setTimeout(() => {
      if (!drag.current) list.style.scrollSnapType = "";
    }, 700);
  }

  function touch() {
    touchedAt.current = Date.now();
  }

  function show(index: number) {
    const list = ref.current;
    list?.scrollTo({
      left: index * list.clientWidth,
      behavior: reducedMotion() ? "instant" : "smooth",
    });
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured products"
      className="relative overflow-hidden rounded-card shadow-card sm:rounded-[28px]"
      onPointerEnter={(event) => {
        paused.current = event.pointerType === "mouse";
      }}
      onPointerLeave={() => {
        paused.current = false;
      }}
      onPointerDown={touch}
      onTouchMove={touch}
      onTouchEnd={touch}
    >
      <ul
        ref={ref}
        onScroll={handleScroll}
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={(event) => {
          // Letting go after a drag must not open the link.
          if (!dragged.current) return;
          dragged.current = false;
          event.preventDefault();
          event.stopPropagation();
        }}
        onDragStart={(event) => event.preventDefault()}
        className="cursor-grab select-none active:cursor-grabbing flex snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto overscroll-x-contain"
      >
        {[...slides, slides[0]].map(({ src, alt, position }, index) => {
          const copy = index === slides.length;
          return (
            <li
              key={index}
              aria-hidden={copy || undefined}
              className="w-full shrink-0 snap-start snap-always"
            >
              <Link
                href={SHOP_PATH}
                tabIndex={copy ? -1 : undefined}
                className="relative block cursor-[inherit] aspect-video outline-none focus-visible:ring-4 focus-visible:ring-ring focus-visible:ring-inset sm:aspect-2/1 lg:aspect-5/2"
              >
                <Image
                  src={src}
                  alt={alt}
                  fill
                  {...(index === 0
                    ? { preload: true }
                    : { loading: "eager", fetchPriority: "low" })}
                  sizes="(min-width: 1344px) 1280px, 100vw"
                  className={`-z-10 object-cover ${position}`}
                />
              </Link>
            </li>
          );
        })}
      </ul>

      {/* Sits just above the badges that overlap the photo. */}
      <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 rounded-full bg-black/35 px-1.5 sm:bottom-10">
        {slides.map(({ src }, index) => (
          <button
            key={src}
            type="button"
            aria-label={`Show banner ${index + 1}`}
            aria-current={index === current || undefined}
            onClick={() => show(index)}
            className="group grid h-6 min-w-6 cursor-pointer place-items-center rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring"
          >
            <span className="size-2 rounded-full bg-white/70 transition-all group-aria-[current]:w-5 group-aria-[current]:bg-white" />
          </button>
        ))}
      </div>
    </div>
  );
}
