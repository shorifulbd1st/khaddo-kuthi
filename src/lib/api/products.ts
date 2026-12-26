import { mockDescriptions, mockStorage } from "@/lib/mock/product-details";
import { mockProducts } from "@/lib/mock/products";
import type { Product, ProductDetails } from "@/types";

// Mock data for now. Swap the bodies for the real endpoints when the backend is ready.

/** All products, most popular first. */
export async function getProducts(): Promise<Product[]> {
  return mockProducts;
}

export async function getProduct(
  slug: string,
): Promise<ProductDetails | undefined> {
  const product = mockProducts.find((item) => item.slug === slug);
  return (
    product && {
      ...product,
      description: mockDescriptions[product.nameEn] ?? "",
      storage: mockStorage[product.category] ?? "",
    }
  );
}

/** Other pack sizes of the same item, smallest first. Includes the product itself. */
export async function getSizes(product: Product): Promise<Product[]> {
  return mockProducts
    .filter(({ name }) => name === product.name)
    .sort((a, b) => a.grams - b.grams);
}

/** Different items to show below a product: same category first, then the most popular. */
export async function getRelatedProducts(
  product: Product,
  limit = 5,
): Promise<Product[]> {
  const others = mockProducts.filter(({ name }) => name !== product.name);
  return [
    ...others.filter(({ category }) => category === product.category),
    ...others.filter(({ category }) => category !== product.category),
  ].slice(0, limit);
}

export async function getBestSellers(limit = 10): Promise<Product[]> {
  return mockProducts
    .filter(({ availability }) => availability !== "out-of-stock")
    .slice(0, limit);
}
