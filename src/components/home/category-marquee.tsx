import Image from "next/image";
import Link from "next/link";
import { categoryHref } from "@/lib/navigation";
import type { Category } from "@/types";

// Two rows per half keep wide screens filled.
const COPIES = [0, 1, 2, 3];

export function CategoryMarquee({ tiles }: { tiles: Category[] }) {
  return (
    <div>
      <div className="marquee overflow-hidden mask-x-from-95% mask-x-to-100%">
        <div className="marquee-track flex w-max py-2">
          {COPIES.map((copy) => (
            <ul key={copy} aria-hidden={copy > 0} className="flex">
              {tiles.map(({ slug, name, image }) => (
                <li key={slug} className="w-36 shrink-0 px-2.5 sm:w-50 sm:px-4">
                  <Link
                    href={categoryHref(slug)}
                    // Only the first copy is reachable by keyboard and screen reader.
                    tabIndex={copy > 0 ? -1 : undefined}
                    className="group block rounded-2xl text-center outline-none"
                  >
                    <span className="mx-auto block aspect-square overflow-hidden rounded-full bg-[#e6efd8] group-focus-visible:ring-3 group-focus-visible:ring-ring">
                      <Image
                        src={image}
                        alt=""
                        width={168}
                        height={168}
                        className="size-full object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-105"
                      />
                    </span>
                    <span className="mt-3 block text-sm font-medium group-hover:text-brand sm:text-base">
                      {name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
