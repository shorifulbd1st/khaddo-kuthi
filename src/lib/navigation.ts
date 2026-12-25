export const SHOP_PATH = "/products";
export const CHECKOUT_PATH = "/checkout";

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Our Products", href: SHOP_PATH },
  { label: "About Us", href: "/#about" },
  { label: "Our Impact", href: "/#impact" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/#contact" },
];

export const popularSearches = [
  "Honey",
  "Ghee",
  "Mustard oil",
  "Jaggery",
  "Black cumin",
];

export function categoryHref(slug: string) {
  return `${SHOP_PATH}?cat=${slug}`;
}

export function searchHref(query: string) {
  return `${SHOP_PATH}?q=${encodeURIComponent(query)}`;
}
