import { Phone, Truck } from "lucide-react";
import Link from "next/link";
import { getCategories } from "@/lib/api/categories";
import { TRACK_PATH } from "@/lib/navigation";
import { PHONE, PHONE_HREF } from "@/lib/site";
import { DesktopNav } from "./desktop-nav";
import { HeaderSearch } from "./header-search";
import { Logo } from "./logo";
import { MobileMenu } from "./mobile-menu";
import { SearchDialog } from "./search-dialog";

export async function Header() {
  const categories = await getCategories();

  return (
    <header className="sticky top-0 z-40 h-(--header-height) shrink-0 border-b border-[#d9e4d0] bg-[#f2f6ee]/90 text-[#16301f] backdrop-blur-md">
      <div className="page-container flex h-full items-center justify-between gap-2 sm:gap-3">
        <Logo />

        <div className="ml-auto flex items-center gap-0.5 sm:gap-2 lg:gap-3">
          <DesktopNav categories={categories} />
          <HeaderSearch />
          <div className="lg:hidden">
            <SearchDialog />
          </div>
          <a
            href={PHONE_HREF}
            aria-label={`Call ${PHONE}`}
            className="flex items-center gap-2 rounded-full border border-[#2e7d32]/30 p-1 text-sm font-medium transition-colors outline-none hover:bg-[#d8ecd0]/60 focus-visible:ring-3 focus-visible:ring-ring sm:pr-3.5"
          >
            <span className="grid size-8 place-items-center rounded-full bg-[#d8ecd0] text-[#2e7d32]">
              <Phone aria-hidden="true" className="size-4" />
            </span>
            <span className="hidden sm:inline">{PHONE}</span>
          </a>
          <Link
            href={TRACK_PATH}
            aria-label="Track your order"
            title="Track your order"
            className="group shrink-0 rounded-full border border-[#2e7d32]/30 p-1 transition-colors outline-none hover:border-[#2e7d32] focus-visible:ring-3 focus-visible:ring-ring"
          >
            <span className="grid size-8 place-items-center rounded-full bg-[#d8ecd0] text-[#2e7d32] transition-colors group-hover:bg-[#2e7d32] group-hover:text-white">
              <Truck aria-hidden="true" className="size-4.5" />
            </span>
          </Link>
          <MobileMenu categories={categories} />
        </div>
      </div>
    </header>
  );
}
