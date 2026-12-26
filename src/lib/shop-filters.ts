import { isOnSale } from "@/lib/product";
import type { Category, Product } from "@/types";

export const PAGE_SIZE = 12;

export const priceRanges = [
  { value: "under-200", label: "Under ৳200", min: 0, max: 199 },
  { value: "200-500", label: "৳200 – ৳500", min: 200, max: 500 },
  { value: "501-1000", label: "৳501 – ৳1,000", min: 501, max: 1000 },
  { value: "over-1000", label: "Over ৳1,000", min: 1001, max: Infinity },
];

export const availabilityOptions = [
  { value: "in-stock", label: "In stock" },
  { value: "pre-order", label: "Pre-order" },
  { value: "on-sale", label: "On sale" },
];

export const sortOptions = [
  { value: "popular", label: "Most popular" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
];

/** Groups double as URL parameter names. */
export type FilterGroup = "cat" | "price" | "avail";
export type Filters = Record<FilterGroup, string[]>;

export type ShopState = {
  filters: Filters;
  query: string;
  sort: string;
  limit: number;
};

export const noFilters: Filters = { cat: [], price: [], avail: [] };

export function parseShopState(
  params: Pick<URLSearchParams, "get">,
  categories: Category[],
): ShopState {
  const pick = (name: FilterGroup, allowed: string[]) => {
    const chosen = (params.get(name) ?? "").split(",");
    return allowed.filter((value) => chosen.includes(value));
  };
  const sort = params.get("sort");
  const limit = Number(params.get("show"));

  return {
    filters: {
      cat: pick("cat", categories.map(({ slug }) => slug)),
      price: pick("price", priceRanges.map(({ value }) => value)),
      avail: pick("avail", availabilityOptions.map(({ value }) => value)),
    },
    query: (params.get("q") ?? "").trim(),
    sort: sortOptions.some(({ value }) => value === sort) ? sort! : "popular",
    limit: Number.isInteger(limit) && limit > PAGE_SIZE ? limit : PAGE_SIZE,
  };
}

export function toggleFilter(
  filters: Filters,
  group: FilterGroup,
  value: string,
): Filters {
  const current = filters[group];
  return {
    ...filters,
    [group]: current.includes(value)
      ? current.filter((item) => item !== value)
      : [...current, value],
  };
}

export function countFilters(filters: Filters) {
  return filters.cat.length + filters.price.length + filters.avail.length;
}

function matchesFilter(product: Product, group: FilterGroup, value: string) {
  if (group === "cat") return product.category === value;
  if (group === "price") {
    const range = priceRanges.find((item) => item.value === value);
    return !!range && product.price >= range.min && product.price <= range.max;
  }
  return value === "on-sale"
    ? isOnSale(product)
    : product.availability === value;
}

export function countMatches(
  products: Product[],
  group: FilterGroup,
  value: string,
) {
  return products.filter((product) => matchesFilter(product, group, value))
    .length;
}

/** Choices within a group widen the result, separate groups narrow it. */
export function filterProducts(
  products: Product[],
  categories: Category[],
  { filters, query, sort }: Pick<ShopState, "filters" | "query" | "sort">,
) {
  const words = query.normalize("NFC").toLowerCase().split(/\s+/).filter(Boolean);
  const categoryNames = new Map(categories.map((c) => [c.slug, c.name]));

  const result = products.filter((product) => {
    const text = [
      product.name,
      product.size,
      product.nameBn,
      categoryNames.get(product.category),
    ]
      .join(" ")
      .normalize("NFC")
      .toLowerCase();

    return (
      words.every((word) => text.includes(word)) &&
      (Object.keys(filters) as FilterGroup[]).every(
        (group) =>
          filters[group].length === 0 ||
          filters[group].some((value) => matchesFilter(product, group, value)),
      )
    );
  });

  if (sort === "newest") return result.sort((a, b) => b.id - a.id);
  if (sort === "price-asc") return result.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") return result.sort((a, b) => b.price - a.price);
  return result; // the API already returns the most popular first
}
