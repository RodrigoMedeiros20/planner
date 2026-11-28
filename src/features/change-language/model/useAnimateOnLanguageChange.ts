import { useEffect, useRef, type RefObject } from 'react'
import { useTranslation } from 'react-i18next'
import { EASE_OUT, prefersReducedMotion } from '@/shared/lib/motion'

export function useAnimateOnLanguageChange(
  elementRef: RefObject<HTMLElement | null>,
) {
  const { i18n } = useTranslation()
  const previousLanguage = useRef(i18n.language)

  useEffect(() => {
    if (previousLanguage.current === i18n.language) return
    previousLanguage.current = i18n.language

    if (prefersReducedMotion()) return

    elementRef.current?.animate?.(
      [
        { opacity: 0, transform: 'translateY(10px)' },
        { opacity: 1, transform: 'none' },
      ],
      { duration: 500, easing: EASE_OUT },
    )
  }, [i18n.language, elementRef])
}
