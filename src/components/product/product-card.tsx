import Image from "next/image";
import Link from "next/link";
import {
  discountPercent,
  formatPrice,
  productHref,
} from "@/lib/product";
import type { Product } from "@/types";
import { AddToBag } from "./add-to-bag";
import { BuyNow } from "./buy-now";

function badgeText(product: Product) {
  if (product.availability === "out-of-stock") return "Out of stock";
  if (product.availability === "pre-order") return "Pre-order";
  const discount = discountPercent(product);
  if (discount > 0) return `${discount}% off`;
  return product.bestseller ? "Bestseller" : null;
}

export function ProductCard({
  product,
  categoryName,
  preload = false,
  buyNow = false,
}: {
  product: Product;
  categoryName: string;
  preload?: boolean;
  buyNow?: boolean;
}) {
  const badge = badgeText(product);
  const discount = discountPercent(product);

  return (
    <article className="group relative flex h-full flex-col rounded-[18px] border bg-card p-1.5 shadow-card transition-shadow hover:shadow-[0_8px_24px_#233c111f] has-[a:focus-visible]:ring-3 has-[a:focus-visible]:ring-ring">
      <div className="relative aspect-square overflow-hidden rounded-[13px] bg-[#f1f5e6]">
        {/* Multiply hides the white backdrop of the product photos. */}
        <Image
          src={product.image}
          alt=""
          fill
          preload={preload}
          sizes="(min-width: 1280px) 240px, (min-width: 768px) 31vw, 46vw"
          className="object-contain p-2 mix-blend-multiply transition-transform duration-300 motion-safe:group-hover:scale-[1.04]"
        />
        {badge && (
          <span className="absolute top-2 left-2 rounded-full bg-white px-2.5 py-1 text-[11px] leading-none font-semibold text-brand">
            {badge}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-2 pt-3 sm:p-2.5 sm:pt-3">
        <p className="truncate text-[11px] font-semibold tracking-wider text-brand uppercase">
          {categoryName}
        </p>
        <h2
          lang="bn"
          className="mt-1 font-sans text-[15px] leading-normal font-semibold sm:text-base sm:leading-normal"
        >
          {/* The link covers the whole card; the bag button sits above it. */}
          <Link
            href={productHref(product.slug)}
            className="outline-none after:absolute after:inset-0 after:rounded-[18px]"
          >
            <span className="line-clamp-2">{product.name}</span>{" "}
            {/* On its own line so a long name can never cut it off. */}
            <span className="block text-sm font-normal text-muted-foreground">
              {product.size}
            </span>
          </Link>
        </h2>
        <p className="mt-auto flex flex-wrap items-baseline gap-x-2 pt-1.5 pb-2.5">
          <span className="text-lg font-bold text-brand-deep">
            {formatPrice(product.price)}
          </span>
          {discount > 0 && product.oldPrice && (
            <>
              <s className="text-xs text-muted-foreground">
                <span className="sr-only">Old price </span>
                {formatPrice(product.oldPrice)}
              </s>
              <span className="text-xs font-semibold text-brand">
                {discount}% off
              </span>
            </>
          )}
        </p>
        <div className="relative z-10 space-y-2">
          <AddToBag product={product} />
          {buyNow && <BuyNow product={product} />}
        </div>
      </div>
    </article>
  );
}
