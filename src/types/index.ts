export type Category = {
  slug: string;
  name: string;
};

export type Availability = "in-stock" | "pre-order" | "out-of-stock";

// Every pack size is its own product. Sizes of one item share the same `name`.
export type Product = {
  id: number; // higher means newer
  slug: string;
  name: string; // Bangla
  size: string; // Bangla, e.g. ৫০০ গ্রাম
  nameEn: string; // only used for search
  category: string; // Category.slug
  price: number; // taka
  oldPrice?: number;
  grams: number;
  image: string;
  availability: Availability;
  bestseller?: boolean;
};

export type ProductDetails = Product & {
  description: string;
  storage: string;
};
