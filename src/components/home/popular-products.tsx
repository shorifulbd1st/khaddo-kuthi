import { ProductCard } from "@/components/product/product-card";
import { categoryHref } from "@/lib/navigation";
import type { Category, Product } from "@/types";
import { Carousel, carouselItem } from "./carousel";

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
          <Carousel
            key={shelf.title}
            label={shelf.title}
            heading={
              <h3 className="text-2xl font-semibold text-brand-deep sm:text-[28px]">
                {shelf.title}
              </h3>
            }
            text={`${items.length} products`}
            link={{
              label: "View all",
              href: categoryHref(shelf.categories.join(",")),
            }}
          >
            {items.map((product) => (
              <li key={product.slug} className={carouselItem}>
                <ProductCard
                  product={product}
                  categoryName={names.get(product.category) ?? ""}
                />
              </li>
            ))}
          </Carousel>
        );
      })}
    </div>
  );
}
