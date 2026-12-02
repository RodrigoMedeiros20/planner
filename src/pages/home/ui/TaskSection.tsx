import type { ReactNode } from 'react'

type TaskSectionProps = {
  title: string
  count: number
  children: ReactNode
}

export function TaskSection({ title, count, children }: TaskSectionProps) {
  return (
    <section className="animate-rise flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <h2 className="text-base font-bold">{title}</h2>
        <span className="bg-muted text-muted-foreground rounded-full px-2 py-0.5 text-xs font-semibold tabular-nums">
          {count}
        </span>
      </div>
      <ul className="flex flex-col gap-2.5">{children}</ul>
    </section>
  )
}
