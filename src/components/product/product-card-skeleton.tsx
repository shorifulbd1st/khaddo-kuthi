/** The same box, padding and line heights as ProductCard, so nothing moves. */
export function ProductCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="flex h-full flex-col rounded-[10px] bg-card p-1.5 ring-1 ring-[#123c190f] ring-inset"
    >
      <div className="skeleton aspect-square rounded-[6px]" />
      <div className="flex flex-1 flex-col p-2 pt-3 sm:p-2.5 sm:pt-3">
        <div className="flex h-[17px] items-center">
          <div className="skeleton h-2.5 w-1/3 rounded" />
        </div>
        {/* Two bars in the height of one line, which is what product names take. */}
        <div className="mt-1 flex h-[22.5px] flex-col justify-center gap-1">
          <div className="skeleton h-2 w-[90%] rounded" />
          <div className="skeleton h-2 w-[60%] rounded" />
        </div>
        <div className="mt-auto flex h-11 items-center pt-1.5 pb-2.5">
          <div className="skeleton h-4.5 w-2/5 rounded" />
        </div>
        <div className="skeleton h-11 rounded-sm" />
      </div>
    </div>
  );
}
