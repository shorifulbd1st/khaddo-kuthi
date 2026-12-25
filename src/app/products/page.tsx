import type { Metadata } from "next";
import { Suspense } from "react";
import { Shop } from "@/components/shop/shop";
import { ShopSkeleton } from "@/components/shop/shop-skeleton";
import { getCategories } from "@/lib/api/categories";
import { getProducts } from "@/lib/api/products";

export const metadata: Metadata = {
  title: "Our Products",
  description:
    "Honey, ghee, mustard oil, spices, rice, lentils and date jaggery. Cash on delivery across Bangladesh.",
};

async function ShopSection({
  searchParams,
}: Pick<PageProps<"/products">, "searchParams">) {
  // Waiting for the request lets the server render the filtered list,
  // so products are in the HTML instead of appearing after the scripts load.
  await searchParams;
  const [products, categories] = await Promise.all([
    getProducts(),
    getCategories(),
  ]);

  return <Shop products={products} categories={categories} />;
}

export default function ProductsPage({ searchParams }: PageProps<"/products">) {
  return (
    <main className="mx-auto w-full max-w-[1344px] flex-1 px-3.5 pt-6 pb-16 min-[380px]:px-4.5 sm:px-8">
      <Suspense fallback={<ShopSkeleton />}>
        <ShopSection searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
