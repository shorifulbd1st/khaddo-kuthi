"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { categoryHref, SHOP_PATH } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import type { Category } from "@/types";

export function DesktopNav({ categories }: { categories: Category[] }) {
  const active = usePathname() === SHOP_PATH;

  return (
    <nav aria-label="Main navigation" className="hidden lg:block">
      <div
        className={cn(
          "flex items-center rounded-full pr-2 text-[15px] text-[#3f5747] transition-colors hover:bg-[#d8ecd0]/60",
          active && "bg-[#d8ecd0] text-[#16301f] hover:bg-[#d8ecd0]",
        )}
      >
        <Link
          href={SHOP_PATH}
          aria-current={active ? "page" : undefined}
          className="rounded-full py-2 pr-1 pl-4 font-medium outline-none focus-visible:ring-3 focus-visible:ring-ring"
        >
          Shop
        </Link>
        <DropdownMenu modal={false}>
          <DropdownMenuTrigger
            aria-label="Show product categories"
            className="group grid size-6 cursor-pointer place-items-center rounded-full outline-none hover:bg-current/10 focus-visible:ring-3 focus-visible:ring-ring"
          >
            <ChevronDown className="size-3.5 transition-transform group-data-[state=open]:rotate-180" />
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="center"
            sideOffset={14}
            className="w-52 rounded-2xl p-2"
          >
            {categories.map((category) => (
              <DropdownMenuItem
                key={category.slug}
                asChild
                className="cursor-pointer rounded-lg px-3 py-2 font-medium"
              >
                <Link href={categoryHref(category.slug)}>
                  {category.name}
                </Link>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </nav>
  );
}
