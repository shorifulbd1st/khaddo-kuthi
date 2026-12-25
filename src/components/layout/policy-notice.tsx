import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

/** Stands in for a link until the policy pages are written. */
export function PolicyNotice({
  policy,
  className,
}: {
  policy: string;
  className?: string;
}) {
  return (
    <Popover>
      <PopoverTrigger
        type="button"
        className={cn(
          "cursor-pointer rounded-sm outline-none focus-visible:ring-3 focus-visible:ring-ring",
          className,
        )}
      >
        {policy}
      </PopoverTrigger>
      <PopoverContent side="top" className="w-60 rounded-2xl p-4">
        Our {policy.toLowerCase()} will be published before launch.
      </PopoverContent>
    </Popover>
  );
}
