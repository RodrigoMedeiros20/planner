import { Skeleton } from '@/shared/ui/skeleton'

export function BoardCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="bg-card border-border flex items-center gap-3 rounded-[18px] border p-5"
    >
      <Skeleton className="size-9 shrink-0 rounded-[11px]" />
      <Skeleton className="h-4 w-32" />
    </div>
  )
}
