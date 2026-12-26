"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function Logo({
  light = false,
  className,
}: {
  /** White lettering, for dark backgrounds. */
  light?: boolean;
  className?: string;
}) {
  const pathname = usePathname();

  return (
    <Link
      href="/"
      aria-label="Khaddo Kuthi home"
      onClick={(event) => {
        // Next.js does not scroll when the home page is already open.
        if (pathname === "/" && !event.ctrlKey && !event.metaKey && !event.shiftKey)
          window.scrollTo({ top: 0 });
      }}
      className={cn(
        "inline-block shrink-0 rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring",
        className,
      )}
    >
      <Image
        src={light ? "/images/logo-light.webp" : "/images/logo.webp"}
        alt=""
        width={640}
        height={227}
        sizes="180px"
        loading={light ? "lazy" : "eager"}
        className="h-10 w-auto sm:h-12"
      />
    </Link>
  );
}
