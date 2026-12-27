import { ProductCardSkeleton } from "@/components/product/product-card-skeleton";
import { cn } from "@/lib/utils";

/** One row of five on wide screens, three on tablets, two on phones. */
function ProductRow() {
  return (
    <ul className="grid grid-cols-2 gap-2.5 md:grid-cols-3 lg:grid-cols-5">
      {Array.from({ length: 5 }, (_, index) => (
        <li
          key={index}
          className={cn(index === 2 && "max-md:hidden", index > 2 && "max-lg:hidden")}
        >
          <ProductCardSkeleton />
        </li>
      ))}
    </ul>
  );
}

function TitleBar() {
  return <div className="skeleton mb-4 h-9 w-56 rounded sm:h-10" />;
}

export function CategoriesSkeleton() {
  return (
    <div role="status" className="flex gap-4 overflow-hidden py-2 sm:justify-center">
      <span className="sr-only">Loading categories</span>
      {Array.from({ length: 7 }, (_, index) => (
        <div key={index} className="w-24 shrink-0 sm:w-36">
          <div className="skeleton mx-auto size-20 rounded-full sm:size-29" />
          <div className="skeleton mx-auto mt-2.5 h-5 w-16 rounded sm:h-5.5" />
        </div>
      ))}
    </div>
  );
}

export function BestSellersSkeleton() {
  return (
    <div role="status">
      <span className="sr-only">Loading best sellers</span>
      <TitleBar />
      <ProductRow />
    </div>
  );
}

export function PopularSkeleton() {
  return (
    <div role="status" className="space-y-10 sm:space-y-14">
      <span className="sr-only">Loading products</span>
      {[0, 1].map((shelf) => (
        <div key={shelf}>
          <TitleBar />
          <ProductRow />
        </div>
      ))}
    </div>
  );
}
