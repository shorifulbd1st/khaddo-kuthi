import { ProductCardSkeleton } from "@/components/product/product-card-skeleton";
import { ProductGrid } from "@/components/product/product-grid";
import { cn } from "@/lib/utils";

export function ShopSkeleton() {
  return (
    <div role="status">
      <span className="sr-only">Loading products</span>
      <div className="pt-5">
        <div className="skeleton h-5 w-40 rounded" />
      </div>
      <div className="skeleton mt-2 h-9 w-52 rounded sm:h-10" />
      <div className="mt-4 border-b" />

      <div className="gap-8 lg:grid lg:grid-cols-[236px_1fr] xl:gap-12">
        <div aria-hidden="true" className="hidden pt-3.5 lg:block">
          <div className="flex h-11 items-center border-b">
            <div className="skeleton h-4 w-16 rounded" />
          </div>
          {[0, 1, 2].map((group) => (
            <div key={group} className="space-y-4 border-b py-5">
              <div className="skeleton h-4 w-24 rounded" />
              {[0, 1, 2, 3].map((row) => (
                <div key={row} className="skeleton h-4 w-full rounded" />
              ))}
            </div>
          ))}
        </div>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5 py-3.5">
            <div className="order-last flex h-5 w-full items-center lg:order-none lg:mr-auto lg:w-auto">
              <div className="skeleton h-4 w-24 rounded" />
            </div>
            <div className="skeleton h-11 w-full rounded-full sm:w-auto sm:flex-1 lg:w-80 lg:flex-none" />
            <div className="skeleton h-11 w-24 rounded-full lg:hidden" />
            <div className="skeleton ml-auto h-11 max-w-44 flex-1 rounded-full sm:w-44 sm:flex-none lg:ml-0" />
          </div>
          <ProductGrid>
            {/* Two on phones, one row on tablets, two rows on wide screens. */}
            {Array.from({ length: 8 }, (_, index) => (
              <li
                key={index}
                className={cn(
                  index === 2 && "max-md:hidden",
                  index > 2 && "max-xl:hidden",
                )}
              >
                <ProductCardSkeleton />
              </li>
            ))}
          </ProductGrid>
        </div>
      </div>
    </div>
  );
}
