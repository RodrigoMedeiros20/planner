export type Theme = 'light' | 'dark'
export type ThemePreference = Theme | 'system'

export const themePreferences = ['light', 'dark', 'system'] as const

const STORAGE_KEY = 'planner:theme'
const DARK_QUERY = '(prefers-color-scheme: dark)'

const listeners = new Set<() => void>()
let preference = readPreference()

function readPreference(): ThemePreference {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    // Storage can be blocked (private mode, strict settings)
  }
  return 'system'
}

function getSystemTheme(): Theme {
  return window.matchMedia?.(DARK_QUERY).matches ? 'dark' : 'light'
}

export function getThemePreference() {
  return preference
}

export function getTheme(): Theme {
  return preference === 'system' ? getSystemTheme() : preference
}

export function applyTheme() {
  document.documentElement.classList.toggle('dark', getTheme() === 'dark')
}

function notify() {
  applyTheme()
  listeners.forEach((listener) => listener())
}

export function setThemePreference(next: ThemePreference) {
  preference = next

  try {
    if (next === 'system') localStorage.removeItem(STORAGE_KEY)
    else localStorage.setItem(STORAGE_KEY, next)
  } catch {
    // The choice still works until the page reloads
  }

  notify()
}

export function subscribeToTheme(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

window.matchMedia?.(DARK_QUERY).addEventListener('change', () => {
  if (preference === 'system') notify()
})
