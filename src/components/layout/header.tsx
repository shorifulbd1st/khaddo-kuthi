import { UserRound } from "lucide-react";
import { CartButton } from "@/components/cart/cart-button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { getCategories } from "@/lib/api/categories";
import { DesktopNav } from "./desktop-nav";
import { Logo } from "./logo";
import { MobileMenu } from "./mobile-menu";
import { SearchDialog } from "./search-dialog";
import { StickyHeader } from "./sticky-header";

export async function Header() {
  const categories = await getCategories();

  return (
    <StickyHeader>
      <div className="relative mx-auto flex h-full max-w-[1224px] items-center justify-between gap-1.5 px-3.5 pt-2.5 min-[380px]:px-4.5 sm:gap-3 sm:px-8 sm:pt-4 xl:gap-5">
        <Logo />

        <div className="flex items-center justify-between gap-3 rounded-[18px] border border-white/65 bg-linear-105 from-white/80 to-[#e5f6ff]/70 p-1 shadow-[0_5px_20px_#31542b10] backdrop-blur-md sm:rounded-3xl sm:px-2 sm:py-1.5 lg:flex-1 lg:pr-3 lg:pl-5">
          <DesktopNav categories={categories} />

          <div className="flex items-center sm:gap-1">
            <SearchDialog />

            <CartButton />

            <Popover>
              <PopoverTrigger className="hidden h-9 cursor-pointer items-center gap-1.5 rounded-full border border-[#b5d59d] bg-[#f8fdf3] px-3 text-[13px] font-semibold text-brand-deep transition-colors outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring sm:flex">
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
    </StickyHeader>
  );
}
