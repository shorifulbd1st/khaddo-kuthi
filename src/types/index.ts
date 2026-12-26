export type Category = {
  slug: string;
  name: string;
  image: string; // square cut-out, transparent background
};

export type Availability = "in-stock" | "pre-order" | "out-of-stock";

// Every pack size is its own product. Sizes of one item share the same `name`.
export type Product = {
  id: number; // higher means newer
  slug: string;
  name: string; // Bangla
  nameEn: string; // only used for search
  size: string; // e.g. 500 g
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

export type OrderRequest = {
  name: string;
  phone: string;
  district: string;
  address: string;
  note?: string;
  items: { slug: string; qty: number }[]; // the backend works out the prices
};
