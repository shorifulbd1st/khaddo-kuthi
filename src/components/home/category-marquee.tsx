import Image from "next/image";
import Link from "next/link";
import { categoryHref } from "@/lib/navigation";
import { photoFit } from "@/lib/product";

export type CategoryTile = {
  slug: string;
  name: string;
  image: string;
  count: number;
};

// Two rows per half keep wide screens filled.
const COPIES = [0, 1, 2, 3];

export function CategoryMarquee({ tiles }: { tiles: CategoryTile[] }) {
  return (
    <div>
      <div className="marquee overflow-hidden mask-x-from-95% mask-x-to-100%">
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
                        className={`size-full ${photoFit(image)}`}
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
    </div>
  );
}
