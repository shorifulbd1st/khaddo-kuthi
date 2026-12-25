"use client";

import { useState } from "react";

// No backend yet, so submitting only says that sign-up is not open.
export function NewsletterForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
    >
      <div className="flex gap-1 rounded-full bg-[#f8fbe8] p-1 focus-within:ring-3 focus-within:ring-ring">
        <input
          type="email"
          name="email"
          required
          autoComplete="email"
          aria-label="Email address"
          placeholder="Your email"
          className="h-10 min-w-0 flex-1 rounded-full bg-transparent px-3.5 text-base text-foreground outline-none placeholder:text-muted-foreground sm:text-sm"
        />
        <button
          type="submit"
          className="h-10 shrink-0 cursor-pointer rounded-full bg-[#b1dd43] px-4 text-sm font-bold text-brand-deep transition-colors outline-none hover:bg-[#c3ea5e] focus-visible:ring-3 focus-visible:ring-brand"
        >
          Subscribe
        </button>
      </div>
      <p role="status" className="mt-2 text-sm text-[#d9f0b4] empty:hidden">
        {submitted && "Newsletter sign-up is opening soon. Please check back."}
      </p>
    </form>
  );
}
