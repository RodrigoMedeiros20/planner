import type { Tables } from '@/shared/api/supabase'

export type UserSettings = {
  dueSoonHours: number | null
}

export function toUserSettings(
  row: Pick<Tables<'user_settings'>, 'due_soon_hours'> | null,
): UserSettings {
  return { dueSoonHours: row?.due_soon_hours ?? null }
}
