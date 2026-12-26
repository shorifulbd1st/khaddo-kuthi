import { ProductCard } from "@/components/product/product-card";
import type { Category, Product } from "@/types";

/** Small categories share a shelf so that every row looks full. */
const shelves = [
  { title: "Honey", categories: ["honey"] },
  { title: "Ghee and oil", categories: ["ghee", "oil"] },
  { title: "Spices", categories: ["spices"] },
  { title: "Rice and lentils", categories: ["rice", "lentils"] },
  { title: "Jaggery", categories: ["jaggery"] },
];

export function PopularProducts({
  products,
  categories,
}: {
  products: Product[];
  categories: Category[];
}) {
  const names = new Map(categories.map((c) => [c.slug, c.name]));

  return (
    <div className="space-y-10 sm:space-y-14">
      {shelves.map((shelf) => {
        const items = products.filter(({ category }) =>
          shelf.categories.includes(category),
        );
        if (items.length === 0) return null;
        return (
          <div key={shelf.title}>
            <h3 className="text-2xl font-bold text-brand-deep sm:text-[26px]">
              {shelf.title}
            </h3>
            <p className="mt-1 mb-3 text-sm text-muted-foreground sm:mb-4">
              {items.length} products
            </p>
            <ul
              aria-label={shelf.title}
              className="grid grid-cols-2 gap-2.5 md:grid-cols-3 lg:grid-cols-5"
            >
              {items.map((product) => (
                <li key={product.slug}>
                  <ProductCard
                    product={product}
                    categoryName={names.get(product.category) ?? ""}
                  />
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
