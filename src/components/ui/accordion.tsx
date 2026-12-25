import { Plus } from "lucide-react";

/** Native details elements that share a name, so only one is open at a time. */
export function Accordion({
  name,
  items,
  firstOpen = false,
}: {
  /** Must be unique per page: the browser closes other items with the same name. */
  name: string;
  items: { title: string; text: string }[];
  firstOpen?: boolean;
}) {
  return (
    <div className="space-y-2">
      {items.map(({ title, text }, index) => (
        <details
          key={title}
          name={name}
          open={firstOpen && index === 0}
          className="group rounded-2xl border bg-card"
        >
          <summary className="flex min-h-13 cursor-pointer list-none items-center justify-between gap-3 rounded-2xl px-4.5 font-semibold outline-none focus-visible:ring-3 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
            {title}
            <Plus
              aria-hidden="true"
              className="size-4 shrink-0 text-brand transition-transform group-open:rotate-45"
            />
          </summary>
          <p className="px-4.5 pb-4.5 text-sm leading-relaxed text-muted-foreground">
            {text}
          </p>
        </details>
      ))}
    </div>
  );
}
