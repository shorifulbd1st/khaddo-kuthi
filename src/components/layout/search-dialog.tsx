"use client";

import { Search } from "lucide-react";
import Form from "next/form";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { popularSearches, searchHref, SHOP_PATH } from "@/lib/navigation";
import { IconButton } from "./icon-button";

export function SearchDialog() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <IconButton aria-label="Search products">
          <Search />
        </IconButton>
      </DialogTrigger>
      {/* Pinned near the top so the phone keyboard does not cover it. */}
      <DialogContent className="top-4 translate-y-0 rounded-card p-5 sm:top-24 sm:max-w-lg sm:p-6">
        <DialogTitle className="text-2xl font-semibold text-brand-deep">
          Search products
        </DialogTitle>
        <DialogDescription className="sr-only">
          Type a product name or pick a popular search
        </DialogDescription>

        <Form
          action={SHOP_PATH}
          onSubmit={() => setOpen(false)}
          className="flex min-w-0 gap-2"
        >
          <input
            type="search"
            name="q"
            required
            autoComplete="off"
            enterKeyHint="search"
            aria-label="Search products"
            placeholder="Rice, honey, oil…"
            className="h-11 min-w-0 flex-1 rounded-full border bg-white px-4 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          />
          <Button type="submit" className="h-11 rounded-full px-5">
            Search
          </Button>
        </Form>

        <div>
          <p className="mb-2 text-muted-foreground">Popular searches</p>
          <ul className="flex flex-wrap gap-2">
            {popularSearches.map((term) => (
              <li key={term}>
                <DialogClose asChild>
                  <Link
                    href={searchHref(term)}
                    className="flex min-h-9 items-center rounded-full border bg-cream px-4 font-medium outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring"
                  >
                    {term}
                  </Link>
                </DialogClose>
              </li>
            ))}
          </ul>
        </div>
      </DialogContent>
    </Dialog>
  );
}
