export const EASE_OUT = 'cubic-bezier(0.2, 0.7, 0.2, 1)'

export function prefersReducedMotion() {
  return (
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  )
}
