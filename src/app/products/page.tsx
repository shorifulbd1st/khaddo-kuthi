import type { Metadata } from "next";

export const metadata: Metadata = { title: "Our Products" };

// Placeholder so header links work. Replaced in phase 3.
export default function ProductsPage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-3 p-6 text-center">
      <h1 className="text-4xl font-bold text-brand-deep">Our Products</h1>
      <p className="text-muted-foreground">The shop is coming soon.</p>
    </main>
  );
}
