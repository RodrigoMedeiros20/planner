import { Check } from 'lucide-react'

export function Logo() {
  return (
    <div className="flex items-center gap-2.5">
      <span className="bg-primary text-primary-foreground flex size-9 items-center justify-center rounded-[10px]">
        <Check className="size-[18px]" strokeWidth={2.6} aria-hidden="true" />
      </span>
      <span className="text-lg font-bold tracking-tight">Planner</span>
    </div>
  )
}
