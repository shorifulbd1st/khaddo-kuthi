import { Search } from "lucide-react";
import Form from "next/form";
import { SHOP_PATH } from "@/lib/navigation";

/** Search box for wide screens; smaller ones use the search dialog. */
export function HeaderSearch() {
  return (
    <Form
      action={SHOP_PATH}
      role="search"
      className="relative hidden w-60 lg:block xl:w-72"
    >
      <input
        type="search"
        name="q"
        required
        autoComplete="off"
        enterKeyHint="search"
        aria-label="Search products"
        placeholder="Search products"
        className="h-10.5 w-full rounded-full border border-[#d9e4d0] bg-[#fbfdf8] pr-11 pl-4 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
      />
      <button
        type="submit"
        aria-label="Search"
        className="absolute top-1/2 right-1 grid size-8.5 -translate-y-1/2 cursor-pointer place-items-center rounded-full text-[#2e7d32] transition-colors outline-none hover:bg-[#d8ecd0] focus-visible:ring-3 focus-visible:ring-ring"
      >
        <Search aria-hidden="true" className="size-4.5" />
      </button>
    </Form>
  );
}
