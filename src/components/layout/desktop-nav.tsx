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
import { categoryHref, navLinks, SHOP_PATH } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import type { Category } from "@/types";

export function DesktopNav({ categories }: { categories: Category[] }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Main navigation" className="hidden lg:block">
      <ul className="flex items-center gap-3.5 text-[13px] font-semibold xl:gap-6 xl:text-sm">
        {navLinks.map(({ label, href }) => {
          const active = pathname === href;
          return (
            <li key={href} className="flex items-center">
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "border-b-2 border-transparent py-2 whitespace-nowrap transition-[border-color] outline-none hover:border-current/40 focus-visible:ring-3 focus-visible:ring-ring",
                  active &&
                    "border-brand-lime hover:border-brand-lime group-data-scrolled/header:border-[#6da733]",
                )}
              >
                {label}
              </Link>
              {href === SHOP_PATH && (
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
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
