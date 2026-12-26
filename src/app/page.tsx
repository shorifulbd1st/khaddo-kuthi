import { Banner } from "@/components/home/banner";
import { Carousel } from "@/components/home/carousel";
import { CategoryMarquee } from "@/components/home/category-marquee";
import { CtaBand } from "@/components/home/cta-band";
import { Faq } from "@/components/home/faq";
import { Impact } from "@/components/home/impact";
import { PopularProducts } from "@/components/home/popular-products";
import { Section, SectionHeading } from "@/components/home/section";
import { Testimonials } from "@/components/home/testimonials";
import { ProductCard } from "@/components/product/product-card";
import { getCategories } from "@/lib/api/categories";
import { getBestSellers, getProducts } from "@/lib/api/products";
import { SHOP_PATH } from "@/lib/navigation";

export default async function Home() {
  const [categories, products, bestSellers] = await Promise.all([
    getCategories(),
    getProducts(),
    getBestSellers(),
  ]);
  const categoryNames = new Map(categories.map((c) => [c.slug, c.name]));
  const tiles = categories.flatMap(({ slug, name }) => {
    const items = products.filter(({ category }) => category === slug);
    return items.length > 0
      ? [{ slug, name, image: items[0].image, count: items.length }]
      : [];
  });

  return (
    <main className="flex-1 overflow-x-clip">
      <Banner />

      <Section id="categories">
        <SectionHeading
          eyebrow="Our Products"
          title="Shop by Category"
          text="A curated range of natural food inspired by Bangladesh."
        />
        <CategoryMarquee tiles={tiles} />
      </Section>

      <Section id="best-sellers">
        <SectionHeading
          eyebrow="Shop favourites"
          title="Best Selling Products"
          link={{ label: "View all", href: SHOP_PATH }}
        />
        <Carousel label="Best selling products" autoPlay>
          {bestSellers.map((product) => (
            <li
              key={product.slug}
              className="w-[44%] min-w-38 shrink-0 snap-start sm:w-[30%] lg:w-[calc((100%-4rem)/5)]"
            >
              <ProductCard
                product={product}
                categoryName={categoryNames.get(product.category) ?? ""}
                buyNow
              />
            </li>
          ))}
        </Carousel>
      </Section>

      <Impact />

      <Section id="products">
        <SectionHeading
          eyebrow="Best from Our Categories"
          title="Popular Products"
          text="Discover familiar favorites and bring a little nature to your table."
        />
        <PopularProducts products={products} categories={categories} />
      </Section>

      <CtaBand />
      <Testimonials />
      <Faq />
    </main>
  );
}
