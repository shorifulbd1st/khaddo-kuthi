/** Contact details used across the site. */
export const PHONE = "01773007915";
export const PHONE_HREF = `tel:+88${PHONE}`;

export function whatsappHref(message?: string) {
  const query = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/88${PHONE}${query}`;
}
