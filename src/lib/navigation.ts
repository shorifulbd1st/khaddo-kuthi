export const SHOP_PATH = "/products";
export const CHECKOUT_PATH = "/checkout";

export const TRACK_PATH = "/order/track";

export const navLinks = [
  { label: "Shop", href: SHOP_PATH },
  { label: "Track your order", href: TRACK_PATH },
];

export const footerLinks = [
  { label: "Home", href: "/" },
  ...navLinks,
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

export const policyLinks = [
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Refund Policy", href: "/refund-policy" },
];
