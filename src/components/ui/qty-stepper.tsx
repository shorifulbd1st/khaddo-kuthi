import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

const buttonClass =
  "grid h-full w-11 shrink-0 cursor-pointer place-items-center rounded-[inherit] transition-colors outline-none hover:bg-current/10 focus-visible:ring-3 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50";

export function QtyStepper({
  label,
  value,
  min = 0,
  max,
  onChange,
  className,
}: {
  label: string;
  value: number;
  min?: number;
  max: number;
  onChange: (value: number) => void;
  className?: string;
}) {
  return (
    <div
      role="group"
      aria-label={`Quantity of ${label}`}
      className={cn(
        "flex h-11 items-center justify-between rounded-sm bg-brand-deep text-white",
        className,
      )}
    >
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={value <= min}
        onClick={() => onChange(value - 1)}
        className={buttonClass}
      >
        <Minus className="size-4" />
      </button>
      <span aria-live="polite" className="font-bold tabular-nums">
        {value}
      </span>
      <button
        type="button"
        data-increase
        aria-label="Increase quantity"
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
        className={buttonClass}
      >
        <Plus className="size-4" />
      </button>
    </div>
  );
}
