import Image from "next/image";
import type { CSSProperties } from "react";
import { getProducts } from "@/lib/api/products";
import { LoaderOverlay } from "./loader-overlay";

const ORBIT_COUNT = 8;

/** Full-screen logo with product photos circling it, for slow page loads. */
export async function BrandLoader() {
  // One photo per item, so that pack sizes do not repeat in the circle.
  const items = new Map((await getProducts()).map((p) => [p.name, p.image]));
  const images = [...items.values()].slice(0, ORBIT_COUNT);

  return (
    <LoaderOverlay>
      <div className="loader-stage">
        <Image
          src="/images/logo.webp"
          alt=""
          width={640}
          height={227}
          sizes="100px"
          loading="eager"
          className="loader-logo"
        />
        <div className="loader-orbit">
          {images.map((image, index) => (
            <span
              key={image}
              className="loader-slot"
              style={{ "--angle": `${(360 / images.length) * index}deg` } as CSSProperties}
            >
              <span className="loader-thumb">
                <Image
                  src={image}
                  alt=""
                  width={44}
                  height={44}
                  loading="eager"
                />
              </span>
            </span>
          ))}
        </div>
      </div>
      <p className="text-sm font-medium text-brand">
        Khaddo Kuthi — loading fresh products
        <span aria-hidden="true" className="loader-dots">
          <span>.</span>
          <span>.</span>
          <span>.</span>
        </span>
      </p>
    </LoaderOverlay>
  );
}
