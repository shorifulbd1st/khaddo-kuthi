const FLY_MS = 780;
const STEPS = 14;
const SIZE = 150;

const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Makes the bag tab and the header count jump. */
export function bumpCart() {
  if (reducedMotion()) return;
  for (const element of document.querySelectorAll("[data-cart-bump]")) {
    element.animate(
      [
        { transform: "scale(1)" },
        { transform: "scale(1.3)", offset: 0.4 },
        { transform: "scale(1)" },
      ],
      { duration: 380, easing: "ease-out" },
    );
  }
}

/**
 * Sends a copy of the product photo flying into the bag tab.
 * Call it before the bag changes, with an element inside the product's
 * card (`article`) or page (`data-product`).
 */
export function flyToCart(origin: Element | null) {
  if (!origin || reducedMotion()) return;
  const photo = origin
    .closest("article, [data-product]")
    ?.querySelector("img");
  if (!photo) return;

  // Start at the button when the photo itself is scrolled out of view.
  let from = photo.getBoundingClientRect();
  if (from.bottom < 0 || from.top > window.innerHeight)
    from = origin.getBoundingClientRect();
  const start = {
    x: from.left + from.width / 2,
    y: from.top + from.height / 2,
  };
  // Middle of the bag tab, which may only be about to appear.
  const end = {
    x: document.documentElement.clientWidth - 32,
    y: window.innerHeight * 0.42 + 40,
  };
  const lift = Math.min(120, Math.abs(end.x - start.x) * 0.2);

  const copy = document.createElement("img");
  copy.src = photo.currentSrc || photo.src;
  copy.alt = "";
  copy.setAttribute("aria-hidden", "true");
  Object.assign(copy.style, {
    position: "fixed",
    top: "0",
    left: "0",
    width: `${SIZE}px`,
    height: `${SIZE}px`,
    maxWidth: "none",
    zIndex: "45",
    pointerEvents: "none",
    background: "#fff",
    objectFit: getComputedStyle(photo).objectFit,
    boxShadow: "0 10px 28px #123c1940",
    willChange: "transform",
  });

  const frames = Array.from({ length: STEPS + 1 }, (_, step) => {
    const t = step / STEPS;
    const x = start.x + (end.x - start.x) * t * (2 - t);
    const y =
      start.y + (end.y - start.y) * t * (2 - t) - lift * 4 * t * (1 - t);
    return {
      offset: t,
      transform: `translate(${x - SIZE / 2}px, ${y - SIZE / 2}px) scale(${1 - 0.84 * t ** 1.5})`,
      borderRadius: `${8 + 42 * t}%`,
      opacity: t > 0.85 ? 1 - ((t - 0.85) / 0.15) * 0.8 : 1,
    };
  });

  document.body.append(copy);
  const flight = copy.animate(frames, {
    duration: FLY_MS,
    easing: "cubic-bezier(.45, 0, .25, 1)",
    fill: "forwards",
  });
  flight.onfinish = () => {
    copy.remove();
    bumpCart();
  };
  flight.oncancel = () => copy.remove();
}
