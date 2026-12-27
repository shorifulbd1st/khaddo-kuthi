/** Contact details used across the site. */
export const PHONE = "01773007915";
export const PHONE_HREF = `tel:+88${PHONE}`;

export function whatsappHref(message?: string) {
  const query = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/88${PHONE}${query}`;
}

// Leave a value empty until it is real; the site hides whatever is empty.
export const EMAIL = "";
export const STREET_ADDRESS = "";

/** Used for canonical and share links. Vercel provides the production domain. */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
