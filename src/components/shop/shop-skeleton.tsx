import { ProductGrid } from "@/components/product/product-grid";
import { PAGE_SIZE } from "@/lib/shop-filters";

export function ShopSkeleton() {
  return (
    <div role="status" className="motion-safe:animate-pulse">
      <span className="sr-only">Loading products</span>
      <div className="h-5 w-40 rounded bg-secondary" />
      <div className="mt-3 h-10 w-56 rounded bg-secondary" />
      <div className="mt-6 lg:ml-[242px]">
        <div className="mb-7 ml-auto h-11 max-w-md rounded-full bg-secondary" />
        <ProductGrid>
          {Array.from({ length: PAGE_SIZE }, (_, index) => (
            <li
              key={index}
              className="h-80 rounded-[18px] border bg-secondary"
            />
          ))}
        </ProductGrid>
      </div>
    </div>
  );
}
