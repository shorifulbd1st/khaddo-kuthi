"use client";

import { Menu, Phone, UserRound } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { categoryHref, navLinks } from "@/lib/navigation";
import { PHONE_HREF, whatsappHref } from "@/lib/site";
import { cn } from "@/lib/utils";
import type { Category } from "@/types";
import { IconButton } from "./icon-button";
import { WhatsAppIcon } from "./whatsapp-icon";

const contactClass =
  "flex h-11 items-center justify-center gap-2 rounded-full border border-brand font-semibold text-brand outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring";

export function MobileMenu({ categories }: { categories: Category[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Close when the desktop nav takes over, e.g. a tablet being rotated.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    const close = () => setOpen(false);
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <IconButton ref={triggerRef} aria-label="Open menu" className="lg:hidden">
          <Menu />
        </IconButton>
      </SheetTrigger>
      <SheetContent
        className="gap-0 overflow-y-auto overscroll-contain data-[side=right]:w-[min(20rem,86vw)]"
        onCloseAutoFocus={(event) => {
          // A plain focus() would scroll back up after following a #section link.
          event.preventDefault();
          triggerRef.current?.focus({ preventScroll: true });
        }}
      >
        <SheetHeader className="border-b px-5 py-4">
          <SheetTitle className="text-xl font-semibold text-brand-deep">
            Menu
          </SheetTitle>
          <SheetDescription className="sr-only">
            Site pages and product categories
          </SheetDescription>
        </SheetHeader>

        <nav aria-label="Mobile navigation" className="px-3 py-3">
          <ul>
            {navLinks.map(({ label, href }) => (
              <li key={href}>
                <SheetClose asChild>
                  <Link
                    href={href}
                    aria-current={pathname === href ? "page" : undefined}
                    className={cn(
                      "flex min-h-11 items-center rounded-lg px-3 text-base font-semibold outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring",
                      pathname === href && "bg-accent text-brand",
                    )}
                  >
                    {label}
                  </Link>
                </SheetClose>
              </li>
            ))}
          </ul>

          <h2 className="mt-4 border-t px-3 pt-4 pb-1 font-sans text-xs font-semibold tracking-wider text-brand uppercase">
            Shop by category
          </h2>
          <ul>
            {categories.map((category) => (
              <li key={category.slug}>
                <SheetClose asChild>
                  <Link
                    href={categoryHref(category.slug)}
                    className="flex min-h-11 items-center rounded-lg px-3 text-[15px] outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring"
                  >
                    {category.name}
                  </Link>
                </SheetClose>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-auto grid grid-cols-2 gap-2 border-t px-5 py-4">
          <a href={PHONE_HREF} className={contactClass}>
            <Phone aria-hidden="true" className="size-4" />
            Call us
          </a>
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className={contactClass}
          >
            <WhatsAppIcon className="size-4" />
            WhatsApp
          </a>
        </div>
        <p className="flex items-center gap-2 border-t px-6 py-4 text-muted-foreground sm:hidden">
          <UserRound className="size-4.5" />
          Account
          <span className="ml-auto rounded-full bg-accent px-2.5 py-1 text-xs font-semibold text-brand-deep">
            Coming soon
          </span>
        </p>
      </SheetContent>
    </Sheet>
  );
}
