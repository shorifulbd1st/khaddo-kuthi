import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Khaddo Kuthi home"
      className={cn(
        "inline-flex shrink-0 items-center gap-1 rounded-lg text-xl leading-none font-extrabold tracking-[-0.055em] whitespace-nowrap text-brand-deep outline-none focus-visible:ring-3 focus-visible:ring-ring min-[380px]:text-[23px] sm:text-[27px] xl:gap-1.5 xl:text-[31px]",
        className,
      )}
    >
      <svg
        viewBox="0 0 64 64"
        aria-hidden="true"
        className="-ml-1 size-9 shrink-0 xl:-ml-1.5 min-[380px]:size-10.5 sm:size-12 xl:size-13.5"
      >
        <path
          d="M9 28 32 5 55 28h-8L32 13 15 30v23h37L39 40l6-5 13 14v12H8V28z"
          fill="currentColor"
        />
        <path
          d="M23 56V36C9 35 6 22 7 19c12 0 20 5 22 15 3-14 12-19 25-19 0 16-10 24-23 26v15z"
          fill="#92ce35"
        />
      </svg>
      <span>
        Khaddo
        <span className="ml-0.5 rounded-[5px] bg-[#65a91e] px-1 py-0.5 text-white">
          Kuthi
        </span>
      </span>
    </Link>
  );
}
