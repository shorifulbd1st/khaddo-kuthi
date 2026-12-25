import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToBag } from "@/components/product/add-to-bag";
import { getProduct, getProducts } from "@/lib/api/products";
import { SHOP_PATH } from "@/lib/navigation";
import { formatPrice, fullName } from "@/lib/product";

export async function generateStaticParams() {
  return (await getProducts()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/product/[slug]">): Promise<Metadata> {
  const product = await getProduct((await params).slug);
  return { title: product ? fullName(product) : "Product not found" };
}

// Basic page so product links work. The full version comes in phase 4.
export default async function ProductPage({
  params,
}: PageProps<"/product/[slug]">) {
  const product = await getProduct((await params).slug);
  if (!product) notFound();

  return (
    <main className="mx-auto w-full max-w-sm flex-1 px-4.5 pt-6 pb-16">
      <Link href={SHOP_PATH} className="text-sm text-brand hover:underline">
        ← All products
      </Link>
      <div className="relative mt-4 aspect-square overflow-hidden rounded-card bg-[#f1f5e6]">
        <Image
          src={product.image}
          alt=""
          fill
          preload
          sizes="384px"
          className="object-contain p-4 mix-blend-multiply"
        />
      </div>
      <h1 lang="bn" className="mt-5 font-sans text-2xl font-bold">
        {fullName(product)}
      </h1>
      <p className="mt-1 mb-4 text-2xl font-bold text-brand">
        {formatPrice(product.price)}
      </p>
      <AddToBag product={product} />
    </main>
  );
}
