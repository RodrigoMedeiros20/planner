export function BoardCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="bg-card border-border flex items-center gap-3 rounded-[18px] border p-5"
    >
      <span className="bg-muted size-9 shrink-0 animate-pulse rounded-[11px]" />
      <span className="bg-muted h-4 w-32 animate-pulse rounded-md" />
    </div>
  )
}
