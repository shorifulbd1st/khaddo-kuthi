import { Check } from "lucide-react";
import {
  availabilityOptions,
  countMatches,
  type FilterGroup,
  type Filters,
  priceRanges,
} from "@/lib/shop-filters";
import type { Category, Product } from "@/types";

export function FilterFields({
  products,
  categories,
  filters,
  onToggle,
}: {
  products: Product[];
  categories: Category[];
  filters: Filters;
  onToggle: (group: FilterGroup, value: string) => void;
}) {
  const groups = [
    {
      group: "cat" as const,
      title: "Category",
      options: categories.map(({ slug, name }) => ({ value: slug, label: name })),
    },
    { group: "price" as const, title: "Price", options: priceRanges },
    {
      group: "avail" as const,
      title: "Availability",
      options: availabilityOptions,
    },
  ];

  return groups.map(({ group, title, options }) => (
    <fieldset key={group} className="border-b py-3 last:border-0">
      <legend className="float-left mb-1 w-full text-sm font-semibold text-muted-foreground">
        {title}
      </legend>
      {options.map(({ value, label }) => (
        <label
          key={value}
          className="clear-both flex min-h-11 cursor-pointer items-center gap-3 text-[15px] hover:text-brand lg:min-h-8.5 lg:text-sm"
        >
          <span className="relative grid size-4.5 shrink-0 place-items-center">
            <input
              type="checkbox"
              checked={filters[group].includes(value)}
              onChange={() => onToggle(group, value)}
              className="peer absolute inset-0 cursor-pointer appearance-none rounded-[5px] border border-[#7f8f7a] bg-white transition-colors outline-none hover:border-brand checked:border-brand checked:bg-brand focus-visible:ring-3 focus-visible:ring-ring"
            />
            <Check
              aria-hidden="true"
              strokeWidth={3}
              className="pointer-events-none relative size-3 scale-50 text-white opacity-0 transition duration-150 peer-checked:scale-100 peer-checked:opacity-100"
            />
          </span>
          {label}
          <span className="ml-auto text-xs text-muted-foreground tabular-nums">
            {countMatches(products, group, value)}
          </span>
        </label>
      ))}
    </fieldset>
  ));
}
