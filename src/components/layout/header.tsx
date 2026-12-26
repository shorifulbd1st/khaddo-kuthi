import { UserRound } from "lucide-react";
import { CartButton } from "@/components/cart/cart-button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { getCategories } from "@/lib/api/categories";
import { DesktopNav } from "./desktop-nav";
import { HeaderShell } from "./header-shell";
import { Logo } from "./logo";
import { MobileMenu } from "./mobile-menu";
import { SearchDialog } from "./search-dialog";

export async function Header() {
  const categories = await getCategories();

  return (
    <HeaderShell>
      <div className="page-container relative flex h-full items-center justify-between gap-1.5 sm:gap-3 xl:gap-5">
        <Logo className="text-white" />

        <div className="relative isolate flex items-center justify-between gap-3 p-1 text-white transition-[color,padding] duration-500 ease-out group-data-scrolled/header:text-brand-deep sm:px-2 sm:py-1 lg:flex-1 lg:pr-0 lg:pl-5 lg:group-data-scrolled/header:pr-3">
          {/* The white pill fades in behind the links once the page is scrolled. */}
          <span
            aria-hidden="true"
            className="absolute inset-0 -z-10 rounded-[18px] bg-linear-105 from-white to-[#eaf5e0] opacity-0 transition duration-500 ease-out group-data-scrolled/header:scale-100 group-data-scrolled/header:opacity-100 motion-safe:scale-x-95 motion-safe:scale-y-75 motion-safe:group-data-scrolled/header:scale-100 sm:rounded-3xl"
          />
          <DesktopNav categories={categories} />

          <div className="flex items-center sm:gap-1">
            <SearchDialog />

            <CartButton />

            <Popover>
              <PopoverTrigger className="hidden h-9 cursor-pointer items-center gap-1.5 rounded-full border border-current/35 px-3 text-[13px] font-semibold transition-[background-color] outline-none hover:bg-current/10 focus-visible:ring-3 focus-visible:ring-ring sm:flex">
                <UserRound className="size-4" />
                Account
              </PopoverTrigger>
              <PopoverContent align="end" className="w-60 rounded-2xl p-4">
                Customer accounts are coming soon.
              </PopoverContent>
            </Popover>

            <MobileMenu categories={categories} />
          </div>
        </div>
      </div>
    </HeaderShell>
  );
}
