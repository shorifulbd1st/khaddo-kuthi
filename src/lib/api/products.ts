import { mockProducts } from "@/lib/mock/products";
import type { Product } from "@/types";

// Mock data for now. Swap the bodies for the real endpoints when the backend is ready.

/** All products, most popular first. */
export async function getProducts(): Promise<Product[]> {
  return mockProducts;
}

export async function getProduct(slug: string): Promise<Product | undefined> {
  return mockProducts.find((product) => product.slug === slug);
}
