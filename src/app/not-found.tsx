import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SHOP_PATH } from "@/lib/navigation";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="page-container flex flex-1 flex-col items-center justify-center py-24 text-center">
      <p className="font-semibold text-brand">404</p>
      <h1 className="mt-2 text-3xl font-bold text-brand-deep sm:text-4xl">
        Page not found
      </h1>
      <p className="mt-3 text-muted-foreground">
        The link may be old, or the product is no longer here.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Button asChild className="h-12 rounded-full px-6">
          <Link href={SHOP_PATH}>Shop products</Link>
        </Button>
        <Button asChild variant="outline" className="h-12 rounded-full px-6">
          <Link href="/">Go home</Link>
        </Button>
      </div>
    </main>
  );
}
