"use client";

import { useEffect, useState } from "react";
import { PHONE, PHONE_HREF } from "@/lib/site";
import { cn } from "@/lib/utils";

const messages = [
  { text: `Order by phone: ${PHONE}`, href: PHONE_HREF },
  { text: "Cash on delivery across Bangladesh" },
  { text: "Date palm jaggery pre-orders are now open" },
];

/** Strip above the header that shows one message at a time. */
export function TopBar() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(
      () => setCurrent((index) => (index + 1) % messages.length),
      4000,
    );
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <div
      role="region"
      aria-label="Store notices"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="bg-[#16301f] text-[13px] text-[#e6f0df]"
    >
      <ul className="page-container grid h-9 place-items-center text-center">
        {messages.map(({ text, href }, index) => (
          <li
            key={text}
            className={cn(
              "[grid-area:1/1] transition-all duration-500",
              index !== current &&
                "invisible opacity-0 motion-safe:translate-y-2",
            )}
          >
            {href ? (
              <a
                href={href}
                className="rounded-sm outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring"
              >
                {text}
              </a>
            ) : (
              text
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
