"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Tabs } from "radix-ui";
import { ProductCard } from "@/components/product/product-card";
import { ProductGrid } from "@/components/product/product-grid";
import { categoryHref, SHOP_PATH } from "@/lib/navigation";
import type { Category, Product } from "@/types";

const LIMIT = 8;

/** One product from every category first, so "All" shows the whole range. */
function mixCategories(products: Product[]) {
  const first = products.filter(
    (product, index) =>
      products.findIndex(({ category }) => category === product.category) ===
      index,
  );
  return [...first, ...products.filter((product) => !first.includes(product))];
}

export function PopularProducts({
  products,
  categories,
}: {
  products: Product[];
  categories: Category[];
}) {
  const names = new Map(categories.map((c) => [c.slug, c.name]));
  const tabs = [
    {
      value: "all",
      label: "All",
      items: mixCategories(products),
      link: { label: "View all products", href: SHOP_PATH },
    },
    ...categories.map(({ slug, name }) => ({
      value: slug,
      label: name,
      items: products.filter(({ category }) => category === slug),
      link: { label: `View all in ${name}`, href: categoryHref(slug) },
    })),
  ];

  return (
    <Tabs.Root defaultValue="all">
      <Tabs.List
        aria-label="Product categories"
        className="mb-5 flex [scrollbar-width:none] gap-2 overflow-x-auto py-1 max-lg:page-bleed lg:flex-wrap lg:justify-center"
      >
        {tabs.map(({ value, label }) => (
          <Tabs.Trigger
            key={value}
            value={value}
            className="min-h-11 shrink-0 cursor-pointer rounded-full border border-[#dce5d1] bg-[#f8faf0] px-4.5 text-sm font-bold text-[#42603a] transition-colors outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring sm:min-h-10 data-[state=active]:border-[#2e701b] data-[state=active]:bg-[#2e701b] data-[state=active]:text-white"
          >
            {label}
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      {tabs.map(({ value, items, link }) => (
        <Tabs.Content
          key={value}
          value={value}
          tabIndex={-1}
          className="outline-none motion-safe:animate-in motion-safe:duration-300 motion-safe:fade-in-0"
        >
          <ProductGrid>
            {items.slice(0, LIMIT).map((product) => (
              <li key={product.slug}>
                <ProductCard
                  product={product}
                  categoryName={names.get(product.category) ?? ""}
                />
              </li>
            ))}
          </ProductGrid>
          <Link
            href={link.href}
            className="mx-auto mt-6 flex h-11 w-fit items-center gap-2 rounded-full border border-brand px-6 font-semibold text-brand transition-colors outline-none hover:bg-brand hover:text-white focus-visible:ring-3 focus-visible:ring-ring"
          >
            {link.label}
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </Tabs.Content>
      ))}
    </Tabs.Root>
  );
}
