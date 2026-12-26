import type { Category, Product } from "@/types";
import { ProductCard } from "./product-card";

export function RelatedProducts({
  products,
  categories,
}: {
  products: Product[];
  categories: Category[];
}) {
  if (products.length === 0) return null;
  const categoryNames = new Map(categories.map((c) => [c.slug, c.name]));

  return (
    <section aria-labelledby="related-title" className="mt-16 sm:mt-20">
      <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
        You may also like
      </p>
      <h2
        id="related-title"
        className="mt-1 mb-5 text-3xl font-semibold text-brand-deep sm:text-4xl"
      >
        More from our pantry
      </h2>
      {/* Swipes sideways on smaller screens, one full row on desktop. */}
      <ul className="flex snap-x gap-3 overflow-x-auto pb-3 max-lg:page-bleed sm:gap-4 lg:grid lg:grid-cols-5 lg:overflow-visible">
        {products.map((product) => (
          <li
            key={product.slug}
            className="w-[46%] max-w-56 min-w-40 shrink-0 snap-start sm:w-[30%] lg:w-auto lg:max-w-none lg:min-w-0"
          >
            <ProductCard
              product={product}
              categoryName={categoryNames.get(product.category) ?? ""}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
