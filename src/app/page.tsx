import { Suspense } from "react";
import { Banner } from "@/components/home/banner";
import { Carousel, carouselItem } from "@/components/home/carousel";
import { CategoryMarquee } from "@/components/home/category-marquee";
import { Faq } from "@/components/home/faq";
import {
  BestSellersSkeleton,
  CategoriesSkeleton,
  PopularSkeleton,
} from "@/components/home/home-skeletons";
import { PopularProducts } from "@/components/home/popular-products";
import { Section, SectionHeading } from "@/components/home/section";
import { ProductCard } from "@/components/product/product-card";
import { getCategories } from "@/lib/api/categories";
import { getBestSellers, getProducts } from "@/lib/api/products";

async function Categories() {
  const [categories, products] = await Promise.all([
    getCategories(),
    getProducts(),
  ]);
  const tiles = categories.filter(({ slug }) =>
    products.some(({ category }) => category === slug),
  );

  return (
    <div className="animate-in duration-200 fade-in">
      <CategoryMarquee tiles={tiles} />
    </div>
  );
}

async function BestSellers() {
  const [categories, bestSellers] = await Promise.all([
    getCategories(),
    getBestSellers(),
  ]);
  const categoryNames = new Map(categories.map((c) => [c.slug, c.name]));

  return (
    <div className="animate-in duration-200 fade-in">
      <Carousel
        label="Best selling products"
        autoPlay
        heading={
          <h2 className="text-3xl font-bold text-brand-deep sm:text-4xl">
            Best Selling Products
          </h2>
        }
      >
        {bestSellers.map((product) => (
          <li key={product.slug} className={carouselItem}>
            <ProductCard
              product={product}
              categoryName={categoryNames.get(product.category) ?? ""}
            />
          </li>
        ))}
      </Carousel>
    </div>
  );
}

async function Popular() {
  const [categories, products] = await Promise.all([
    getCategories(),
    getProducts(),
  ]);

  return (
    <div className="animate-in duration-200 fade-in">
      <PopularProducts products={products} categories={categories} />
    </div>
  );
}

export default function Home() {
  return (
    <main className="flex-1 overflow-x-clip">
      <Banner />

      <Section id="categories">
        <SectionHeading
          eyebrow="Our Products"
          title="Shop by Category"
          text="Pick a category to see everything in it."
        />
        <Suspense fallback={<CategoriesSkeleton />}>
          <Categories />
        </Suspense>
      </Section>

      <Section id="best-sellers">
        <Suspense fallback={<BestSellersSkeleton />}>
          <BestSellers />
        </Suspense>
      </Section>

      <Section id="products">
        <SectionHeading
          eyebrow="Best from Our Categories"
          title="Popular Products"
          text="Honey, ghee, spices, rice and jaggery for the everyday kitchen."
        />
        <Suspense fallback={<PopularSkeleton />}>
          <Popular />
        </Suspense>
      </Section>

      <Faq />
    </main>
  );
}
