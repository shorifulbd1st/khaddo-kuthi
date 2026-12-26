import type { Product } from "@/types";

export function formatPrice(taka: number) {
  return `৳${taka.toLocaleString("en-IN")}`;
}

export function fullName(product: Pick<Product, "name" | "size">) {
  // Non-breaking spaces keep "(500 g)" on one line.
  return `${product.name} (${product.size.replaceAll(" ", "\u00a0")})`;
}

export function productHref(slug: string) {
  return `/product/${slug}`;
}

export function isOnSale(product: Product) {
  return product.oldPrice !== undefined && product.oldPrice > product.price;
}

export function discountPercent(product: Product) {
  if (!product.oldPrice || !isOnSale(product)) return 0;
  return Math.round((1 - product.price / product.oldPrice) * 100);
}

/**
 * Photos in /images/products are cut-outs on white and need room around them.
 * Any other photo is a full scene that fills its frame.
 */
export function photoFit(image: string) {
  return image.startsWith("/images/products/")
    ? "object-contain p-2 mix-blend-multiply"
    : "object-cover";
}
