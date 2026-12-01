import { Skeleton } from '@/shared/ui/skeleton'

export function TaskRowSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="bg-card border-border flex flex-col gap-2 rounded-[14px] border px-4 py-3.5"
    >
      <Skeleton className="h-4 w-48" />
      <Skeleton className="h-3 w-28" />
    </div>
  )
}
