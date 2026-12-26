"use client";

import { ArrowUpDown, X } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ProductCard } from "@/components/product/product-card";
import { ProductGrid } from "@/components/product/product-grid";
import { Button } from "@/components/ui/button";
import {
  availabilityOptions,
  countFilters,
  filterProducts,
  type FilterGroup,
  type Filters,
  noFilters,
  PAGE_SIZE,
  parseShopState,
  priceRanges,
  sortOptions,
  toggleFilter,
} from "@/lib/shop-filters";
import type { Category, Product } from "@/types";
import { FilterFields } from "./filter-fields";
import { FilterSheet } from "./filter-sheet";
import { ShopSearch } from "./shop-search";

/** Changes the URL, which is the single source of truth for the list. */
function updateUrl(
  changes: Record<string, string>,
  history: "push" | "replace" = "push",
) {
  const params = new URLSearchParams(window.location.search);
  if (!("show" in changes)) params.delete("show");
  for (const [name, value] of Object.entries(changes)) {
    if (value) params.set(name, value);
    else params.delete(name);
  }
  const search = params.toString().replaceAll("%2C", ",");
  const url = search ? `?${search}` : window.location.pathname;
  if (history === "push") window.history.pushState(null, "", url);
  else window.history.replaceState(null, "", url);

  // The tools stay on screen, so a new list has to start from its top again.
  // 96px is about where the title has just scrolled away.
  if (!("show" in changes) && window.scrollY > 96) window.scrollTo({ top: 0 });
}

function setFilters(filters: Filters) {
  updateUrl({
    cat: filters.cat.join(","),
    price: filters.price.join(","),
    avail: filters.avail.join(","),
  });
}

function clearAll() {
  updateUrl({ cat: "", price: "", avail: "", q: "" });
}

export function Shop({
  products,
  categories,
}: {
  products: Product[];
  categories: Category[];
}) {
  const state = parseShopState(useSearchParams(), categories);
  const { filters, query, sort, limit } = state;

  const results = filterProducts(products, categories, state);
  const visible = results.slice(0, limit);
  const categoryNames = new Map(categories.map((c) => [c.slug, c.name]));

  const labels: Record<FilterGroup, { value: string; label: string }[]> = {
    cat: categories.map(({ slug, name }) => ({ value: slug, label: name })),
    price: priceRanges,
    avail: availabilityOptions,
  };
  const chips = (Object.keys(labels) as FilterGroup[]).flatMap((group) =>
    labels[group]
      .filter(({ value }) => filters[group].includes(value))
      .map((option) => ({ group, ...option })),
  );

  return (
    <>
      <nav aria-label="Breadcrumb" className="pt-5 text-sm text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-brand">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-foreground">
              All products
            </li>
          </ol>
        </nav>
        <h1 className="mt-2 text-3xl font-bold text-brand-deep sm:text-4xl">
          All products
        </h1>

      {/* Only search and sort stay under the header while the products scroll. */}
      <div className="sticky top-(--header-height) z-20 mt-3 flex min-h-(--shop-bar-height) flex-wrap content-center items-center gap-2.5 border-b page-bleed bg-background py-3.5 lg:mx-0 lg:px-0">
              <ShopSearch
                query={query}
                onSearch={(q) => updateUrl({ q }, "replace")}
              />
              <FilterSheet
                products={products}
                categories={categories}
                filters={filters}
                countResults={(draft) =>
                  filterProducts(products, categories, { ...state, filters: draft })
                    .length
                }
                onApply={setFilters}
              />
              <div className="relative ml-auto max-w-44 min-w-0 flex-1 sm:max-w-none sm:flex-none">
                <ArrowUpDown
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2"
                />
                <select
                  aria-label="Sort products"
                  value={sort}
                  onChange={(event) =>
                    updateUrl({
                      sort: event.target.value === "popular" ? "" : event.target.value,
                    })
                  }
                  className="h-11 w-full cursor-pointer appearance-none truncate rounded-full border bg-white pr-4 pl-10 text-base font-medium outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 sm:text-sm"
                >
                  {sortOptions.map(({ value, label }) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>
      </div>

      <div className="gap-8 lg:grid lg:grid-cols-[236px_1fr] xl:gap-12">
        <aside aria-label="Filters" className="hidden lg:block">
          <div className="sticky top-[calc(var(--header-height)+var(--shop-bar-height))] -ml-1 max-h-[calc(100dvh-var(--header-height)-var(--shop-bar-height))] overflow-y-auto pt-2.5 pr-1 pb-4 pl-1">
            <div className="flex h-11 items-center justify-between border-b">
              <h2 className="font-sans font-semibold">Filters</h2>
              {countFilters(filters) > 0 && (
                <button
                  type="button"
                  onClick={() => setFilters(noFilters)}
                  className="cursor-pointer rounded-sm text-sm text-brand underline underline-offset-3 outline-none focus-visible:ring-3 focus-visible:ring-ring"
                >
                  Clear
                </button>
              )}
            </div>
            <FilterFields
              products={products}
              categories={categories}
              filters={filters}
              onToggle={(group, value) =>
                setFilters(toggleFilter(filters, group, value))
              }
            />
          </div>
        </aside>

        <section aria-label="Products" className="min-w-0">
          <div className="flex min-h-17 flex-wrap items-center gap-2 py-4">
            <p role="status" className="mr-2 text-sm text-muted-foreground">
              {results.length} {results.length === 1 ? "product" : "products"}
              {query && ` for “${query}”`}
            </p>
            {chips.map(({ group, value, label }) => (
              <button
                key={`${group}-${value}`}
                type="button"
                aria-label={`Remove filter ${label}`}
                onClick={() => setFilters(toggleFilter(filters, group, value))}
                className="flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full bg-accent px-3.5 text-sm font-medium text-brand-deep transition-colors outline-none hover:bg-[#d0e5c1] focus-visible:ring-3 focus-visible:ring-ring"
              >
                {label}
                <X aria-hidden="true" className="size-3.5" />
              </button>
            ))}
          </div>

          {results.length === 0 ? (
            <div className="rounded-card border border-dashed px-6 py-16 text-center">
              <h2 className="text-2xl font-semibold text-brand-deep">
                No products match
              </h2>
              <p className="mt-2 mb-5 text-muted-foreground">
                Try another search, or clear the filters.
              </p>
              <Button className="h-11 rounded-full px-6" onClick={clearAll}>
                Show all products
              </Button>
            </div>
          ) : (
            <>
              <ProductGrid>
                {visible.map((product, index) => (
                  <li key={product.slug}>
                    <ProductCard
                      product={product}
                      categoryName={categoryNames.get(product.category) ?? ""}
                      preload={index < 2}
                    />
                  </li>
                ))}
              </ProductGrid>

              {results.length > PAGE_SIZE && (
                <div className="mx-auto mt-10 max-w-52 text-center text-sm">
                  <p className="text-muted-foreground">
                    Showing {visible.length} of {results.length}
                  </p>
                  <div
                    aria-hidden="true"
                    className="my-3 h-0.5 overflow-hidden rounded-full bg-border"
                  >
                    <div
                      className="h-full bg-brand transition-[width]"
                      style={{
                        width: `${(visible.length / results.length) * 100}%`,
                      }}
                    />
                  </div>
                  {visible.length < results.length && (
                    <Button
                      variant="outline"
                      className="h-11 w-full rounded-full border-brand-deep"
                      onClick={() =>
                        updateUrl(
                          { show: String(visible.length + PAGE_SIZE) },
                          "replace",
                        )
                      }
                    >
                      Show{" "}
                      {Math.min(PAGE_SIZE, results.length - visible.length)} more
                    </Button>
                  )}
                </div>
              )}
            </>
          )}
        </section>
      </div>
    </>
  );
}
