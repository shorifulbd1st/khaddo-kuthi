import { ProductGrid } from "@/components/product/product-grid";
import { PAGE_SIZE } from "@/lib/shop-filters";

export function ShopSkeleton() {
  return (
    <div role="status" className="pt-6 motion-safe:animate-pulse">
      <span className="sr-only">Loading products</span>
      <div className="h-5 w-40 rounded bg-secondary" />
      <div className="mt-3 h-10 w-56 rounded bg-secondary" />
      <div className="mt-3 flex h-18 items-center justify-between gap-2.5 border-b">
        <div className="h-11 w-full max-w-105 rounded-full bg-secondary" />
        <div className="h-11 w-40 shrink-0 rounded-full bg-secondary" />
      </div>
      <div className="mt-17 lg:ml-71">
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
