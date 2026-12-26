"use client";

import { SlidersHorizontal } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  countFilters,
  type Filters,
  noFilters,
  toggleFilter,
} from "@/lib/shop-filters";
import type { Category, Product } from "@/types";
import { FilterFields } from "./filter-fields";

/** Phone and tablet filters. Choices only take effect on Apply. */
export function FilterSheet({
  products,
  categories,
  filters,
  countResults,
  onApply,
}: {
  products: Product[];
  categories: Category[];
  filters: Filters;
  countResults: (filters: Filters) => number;
  onApply: (filters: Filters) => void;
}) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(filters);
  const active = countFilters(filters);
  const results = countResults(draft);

  // Close when the sidebar takes over, e.g. a tablet being rotated.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    const close = () => setOpen(false);
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  return (
    <Sheet
      open={open}
      onOpenChange={(next) => {
        if (next) setDraft(filters);
        setOpen(next);
      }}
    >
      <SheetTrigger asChild>
        <Button
          variant="outline"
          className="h-11 rounded-full bg-white px-4 lg:hidden"
        >
          <SlidersHorizontal />
          Filters{active > 0 && ` (${active})`}
        </Button>
      </SheetTrigger>
      <SheetContent
        side="bottom"
        className="gap-0 rounded-t-card data-[side=bottom]:h-auto data-[side=bottom]:max-h-[85dvh]"
      >
        <SheetHeader className="border-b px-5 py-4">
          <SheetTitle className="text-xl font-semibold text-brand-deep">
            Filters
          </SheetTitle>
          <SheetDescription className="sr-only">
            Choose filters, then apply them to the product list
          </SheetDescription>
        </SheetHeader>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5">
          <FilterFields
            products={products}
            categories={categories}
            filters={draft}
            onToggle={(group, value) =>
              setDraft((current) => toggleFilter(current, group, value))
            }
          />
        </div>
        <div className="flex gap-3 border-t px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <Button
            variant="outline"
            className="h-11 flex-1 rounded-full"
            onClick={() => setDraft(noFilters)}
          >
            Clear all
          </Button>
          <Button
            className="h-11 flex-1 rounded-full"
            onClick={() => {
              onApply(draft);
              setOpen(false);
            }}
          >
            Apply ({results})
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
