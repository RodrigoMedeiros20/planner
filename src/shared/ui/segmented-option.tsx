import type { ComponentProps } from 'react'
import { cn } from 'cn'

type SegmentedOptionProps = Omit<ComponentProps<'input'>, 'type'>

export function SegmentedOption({
  children,
  className,
  ...props
}: SegmentedOptionProps) {
  return (
    <label className="cursor-pointer">
      <input type="radio" className="peer sr-only" {...props} />
      <span
        className={cn(
          'border-input peer-checked:border-primary peer-checked:bg-accent peer-checked:text-accent-foreground peer-focus-visible:ring-ring/50 flex h-11 items-center justify-center gap-2 rounded-lg border px-2 text-sm font-semibold transition-colors duration-200 peer-focus-visible:ring-3 [&_svg]:size-4',
          className,
        )}
      >
        {children}
      </span>
    </label>
  )
}
