import * as React from 'react'
import { useTranslation } from 'react-i18next'
import { cn } from 'cn'
import { EASE_OUT, prefersReducedMotion } from '@/shared/lib/motion'
import { Input } from './input'

type PasswordInputProps = Omit<React.ComponentProps<'input'>, 'type' | 'ref'>

function PasswordInput({ className, id, ...props }: PasswordInputProps) {
  const { t } = useTranslation()
  const [isVisible, setIsVisible] = React.useState(false)
  const inputRef = React.useRef<HTMLInputElement>(null)

  function toggleVisibility() {
    setIsVisible((current) => !current)

    if (prefersReducedMotion()) return

    inputRef.current?.animate?.(
      [{ offset: 0, color: 'transparent', letterSpacing: '0.12em' }],
      { duration: 300, easing: EASE_OUT },
    )
  }

  return (
    <div className="relative">
      <Input
        ref={inputRef}
        id={id}
        type={isVisible ? 'text' : 'password'}
        className={cn('pr-11', className)}
        {...props}
      />
      <button
        type="button"
        aria-label={t('common.showPassword')}
        aria-pressed={isVisible}
        aria-controls={id}
        onClick={toggleVisibility}
        className="text-muted-foreground hover:text-foreground focus-visible:ring-ring/50 absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-lg transition-colors outline-none focus-visible:ring-3"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-[18px]"
          aria-hidden="true"
        >
          <path d="M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0" />
          <circle
            cx="12"
            cy="12"
            r="3"
            className={cn(
              'origin-center transition-transform duration-300 ease-out',
              isVisible && 'scale-0',
            )}
          />
          <path
            d="m3 3 18 18"
            pathLength={1}
            className={cn(
              'transition-[stroke-dashoffset,opacity] duration-300 ease-out [stroke-dasharray:1]',
              isVisible
                ? 'opacity-100 [stroke-dashoffset:0]'
                : 'opacity-0 [stroke-dashoffset:1]',
            )}
          />
        </svg>
      </button>
    </div>
  )
}

export { PasswordInput }
