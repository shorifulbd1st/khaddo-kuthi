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
                <li key={slug} className="w-28 shrink-0 sm:w-40">
                  <Link
                    href={categoryHref(slug)}
                    // Only the first copy is reachable by keyboard and screen reader.
                    tabIndex={copy > 0 ? -1 : undefined}
                    className="group block rounded-2xl text-center outline-none"
                  >
                    <span className="mx-auto block size-20 rounded-full bg-[#e3eddb] transition-colors group-hover:bg-[#d6e6ca] sm:size-29 group-focus-visible:ring-3 group-focus-visible:ring-ring">
                      <Image
                        src={image}
                        alt=""
                        width={116}
                        height={116}
                        className="size-full transition-transform duration-300 ease-out motion-safe:group-hover:scale-105"
                      />
                    </span>
                    <span className="mt-2.5 block text-[13px] font-semibold group-hover:text-brand sm:text-[15px]">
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
