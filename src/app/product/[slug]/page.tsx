import { Banknote, Phone, Truck } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PurchasePanel } from "@/components/product/purchase-panel";
import { RelatedProducts } from "@/components/product/related-products";
import { Accordion } from "@/components/ui/accordion";
import { getCategories } from "@/lib/api/categories";
import {
  getProduct,
  getProducts,
  getRelatedProducts,
  getSizes,
} from "@/lib/api/products";
import { categoryHref } from "@/lib/navigation";
import {
  discountPercent,
  formatPrice,
  fullName,
  productHref,
} from "@/lib/product";
import { PHONE, PHONE_HREF } from "@/lib/site";
import { cn } from "@/lib/utils";
import type { Product } from "@/types";

const promises = [
  { icon: Banknote, text: "Pay on delivery" },
  { icon: Truck, text: "Home delivery to all 64 districts" },
];

const schemaAvailability: Record<Product["availability"], string> = {
  "in-stock": "https://schema.org/InStock",
  "pre-order": "https://schema.org/PreOrder",
  "out-of-stock": "https://schema.org/OutOfStock",
};

export async function generateStaticParams() {
  return (await getProducts()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/product/[slug]">): Promise<Metadata> {
  const product = await getProduct((await params).slug);
  if (!product) return { title: "Product not found" };
  return { title: fullName(product), description: product.description };
}

export default async function ProductPage({
  params,
}: PageProps<"/product/[slug]">) {
  const product = await getProduct((await params).slug);
  if (!product) notFound();

  const [categories, sizes, related] = await Promise.all([
    getCategories(),
    getSizes(product),
    getRelatedProducts(product),
  ]);
  const categoryName =
    categories.find(({ slug }) => slug === product.category)?.name ?? "";
  const discount = discountPercent(product);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: fullName(product),
    description: product.description,
    category: categoryName,
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "BDT",
      availability: schemaAvailability[product.availability],
    },
  };

  return (
    <main className="flex-1 bg-linear-to-b from-[#faf2e8] to-background to-[34rem]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <div className="mx-auto max-w-[1344px] px-3.5 pt-6 pb-16 min-[380px]:px-4.5 sm:px-8 sm:pb-20">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-brand">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link
                href={categoryHref(product.category)}
                className="hover:text-brand"
              >
                {categoryName}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" lang="bn" className="text-foreground">
              {fullName(product)}
            </li>
          </ol>
        </nav>

        <div className="mx-auto mt-5 grid max-w-[1060px] items-start gap-7 md:grid-cols-2 lg:gap-13">
          <div className="group relative aspect-square overflow-hidden rounded-card bg-white shadow-card md:sticky md:top-[calc(var(--header-height)+0.5rem)]">
            <Image
              src={product.image}
              alt={fullName(product)}
              fill
              preload
              sizes="(min-width: 1124px) 504px, (min-width: 768px) 47vw, 94vw"
              className="object-contain transition-transform duration-300 motion-safe:group-hover:scale-105"
            />
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wide uppercase">
              <Link
                href={categoryHref(product.category)}
                className="rounded-full bg-[#f4e6d6] px-3 py-1.5 text-[#6b431c] outline-none hover:bg-[#eedbc5] focus-visible:ring-3 focus-visible:ring-ring"
              >
                {categoryName}
              </Link>
              {product.availability === "pre-order" && (
                <span className="rounded-full bg-accent px-3 py-1.5 text-brand-deep">
                  Pre-order
                </span>
              )}
            </div>

            <h1
              lang="bn"
              className="mt-3 text-3xl leading-snug font-semibold text-brand-deep sm:text-4xl sm:leading-snug"
            >
              {fullName(product)}
            </h1>
            <p className="mt-1 flex flex-wrap items-baseline gap-x-3">
              <span className="font-heading text-3xl font-bold text-brand lining-nums">
                {formatPrice(product.price)}
              </span>
              {discount > 0 && product.oldPrice && (
                <>
                  <s className="text-muted-foreground">
                    <span className="sr-only">Old price </span>
                    {formatPrice(product.oldPrice)}
                  </s>
                  <span className="rounded-full bg-accent px-2.5 py-0.5 text-sm font-semibold text-brand-deep">
                    Save {formatPrice(product.oldPrice - product.price)}
                  </span>
                </>
              )}
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              {product.description}
            </p>

            {sizes.length > 1 && (
              <nav aria-label="Pack size" className="mt-5">
                <ul className="flex flex-wrap gap-2">
                  {sizes.map(({ slug, size }) => {
                    const current = slug === product.slug;
                    return (
                      <li key={slug}>
                        <Link
                          href={productHref(slug)}
                          lang="bn"
                          scroll={false}
                          aria-current={current ? "page" : undefined}
                          className={cn(
                            "flex min-h-11 items-center rounded-full border bg-white px-4.5 font-medium transition-colors outline-none hover:border-brand focus-visible:ring-3 focus-visible:ring-ring",
                            current &&
                              "border-brand bg-accent font-semibold text-brand-deep",
                          )}
                        >
                          {size}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            )}

            <div className="mt-5">
              <PurchasePanel key={product.slug} product={product} />
            </div>

            <ul className="mt-4 grid grid-cols-3 gap-2">
              {promises.map(({ icon: Icon, text }) => (
                <li
                  key={text}
                  className="flex flex-col items-center gap-2 rounded-2xl border bg-card px-2 py-3.5 text-center text-xs leading-snug text-muted-foreground"
                >
                  <Icon
                    aria-hidden="true"
                    strokeWidth={1.6}
                    className="size-5 text-brand"
                  />
                  {text}
                </li>
              ))}
              <li>
                <a
                  href={PHONE_HREF}
                  className="flex h-full flex-col items-center gap-2 rounded-2xl border bg-card px-1 py-3.5 text-center text-xs leading-snug text-muted-foreground outline-none hover:border-brand hover:text-brand focus-visible:ring-3 focus-visible:ring-ring"
                >
                  <Phone
                    aria-hidden="true"
                    strokeWidth={1.6}
                    className="size-5 text-brand"
                  />
                  <span>Call {PHONE}</span>
                </a>
              </li>
            </ul>

            <div className="mt-2.5">
              <Accordion
                name={`info-${product.slug}`}
                firstOpen
                items={[
                  { title: "How to store", text: product.storage },
                  {
                    title: "Delivery and returns",
                    text: "We deliver to all 64 districts and you pay in cash when your order arrives. The delivery charge is shown at checkout. Our return policy will be published before launch.",
                  },
                ]}
              />
            </div>
          </div>
        </div>

        <RelatedProducts products={related} categories={categories} />
      </div>
    </main>
  );
}
