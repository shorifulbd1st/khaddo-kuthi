import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function IconButton({ className, ...props }: ComponentProps<"button">) {
  return (
    <button
      type="button"
      className={cn(
        "relative grid size-9 shrink-0 cursor-pointer place-items-center rounded-full transition-[background-color] outline-none hover:bg-current/10 focus-visible:ring-3 focus-visible:ring-ring aria-expanded:bg-current/10 min-[360px]:size-10 sm:size-11 [&_svg]:size-5.5",
        className,
      )}
      {...props}
    />
  );
}
