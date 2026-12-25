"use client";

import { Pause, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { categoryHref } from "@/lib/navigation";

export type CategoryTile = {
  slug: string;
  name: string;
  image: string;
  count: number;
};

// Two rows per half keep wide screens filled.
const COPIES = [0, 1, 2, 3];

export function CategoryMarquee({ tiles }: { tiles: CategoryTile[] }) {
  const [paused, setPaused] = useState(false);

  return (
    <div>
      <div
        className="marquee overflow-hidden mask-x-from-95% mask-x-to-100%"
        data-paused={paused || undefined}
      >
        <div className="marquee-track flex w-max py-2">
          {COPIES.map((copy) => (
            <ul key={copy} aria-hidden={copy > 0} className="flex">
              {tiles.map(({ slug, name, image, count }) => (
                <li key={slug} className="w-32 shrink-0 px-2 sm:w-42 sm:px-3">
                  <Link
                    href={categoryHref(slug)}
                    // Only the first copy is reachable by keyboard and screen reader.
                    tabIndex={copy > 0 ? -1 : undefined}
                    className="group block rounded-2xl text-center outline-none"
                  >
                    <span className="mx-auto block size-27 overflow-hidden rounded-full border-2 border-transparent bg-[#e6efd8] transition duration-200 group-hover:-translate-y-1 group-hover:border-brand group-focus-visible:border-brand group-focus-visible:ring-3 group-focus-visible:ring-ring sm:size-34">
                      <Image
                        src={image}
                        alt=""
                        width={136}
                        height={136}
                        className="size-full object-contain p-3 mix-blend-multiply"
                      />
                    </span>
                    <span className="mt-2.5 block text-sm font-semibold sm:text-base">
                      {name}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {count} {count === 1 ? "product" : "products"}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused(!paused)}
        className="mx-auto mt-2 flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full px-4 text-xs text-muted-foreground outline-none hover:text-brand focus-visible:ring-3 focus-visible:ring-ring motion-reduce:hidden"
      >
        {paused ? (
          <Play aria-hidden="true" className="size-3.5" />
        ) : (
          <Pause aria-hidden="true" className="size-3.5" />
        )}
        {paused ? "Play" : "Pause"}
        <span className="sr-only"> moving categories</span>
      </button>
    </div>
  );
}
