"use client"; // Error boundaries must be Client Components

import { Button } from "@/components/ui/button";

/** Shown when a page cannot get its data. */
export default function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <main className="page-container flex flex-1 flex-col items-center justify-center py-24 text-center">
      <h1 className="text-3xl font-bold text-brand-deep">
        We could not load this page
      </h1>
      <p className="mt-3 text-muted-foreground">
        Please check your internet connection and try once more.
      </p>
      <Button className="mt-6 h-12 rounded-sm px-6" onClick={() => retry()}>
        Try again
      </Button>
    </main>
  );
}
