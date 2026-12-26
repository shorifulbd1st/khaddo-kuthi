"use client";

import { Search } from "lucide-react";
import { useEffect, useRef } from "react";

export function ShopSearch({
  query,
  onSearch,
}: {
  query: string;
  onSearch: (query: string) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const sent = useRef(query);

  // Follow changes made elsewhere (header search, back button) without
  // overwriting what is being typed.
  useEffect(() => {
    if (query === sent.current) return;
    clearTimeout(timer.current);
    sent.current = query;
    if (inputRef.current) inputRef.current.value = query;
  }, [query]);

  useEffect(() => () => clearTimeout(timer.current), []);

  function send() {
    clearTimeout(timer.current);
    const next = inputRef.current?.value.trim() ?? "";
    if (next === sent.current) return;
    sent.current = next;
    onSearch(next);
  }

  return (
    <form
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        send();
        inputRef.current?.blur(); // hides the phone keyboard
      }}
      className="relative w-full sm:w-auto sm:flex-1 lg:w-105 lg:flex-none"
    >
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground"
      />
      <input
        ref={inputRef}
        type="search"
        defaultValue={query}
        onChange={() => {
          clearTimeout(timer.current);
          timer.current = setTimeout(send, 250);
        }}
        autoComplete="off"
        enterKeyHint="search"
        aria-label="Search this list"
        placeholder="Search this list"
        className="h-11 w-full rounded-full border bg-white pr-4 pl-10.5 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 sm:text-sm"
      />
    </form>
  );
}
