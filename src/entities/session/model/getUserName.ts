import type { Session } from '@supabase/supabase-js'

export function getUserName(session: Session | null) {
  const name = session?.user.user_metadata?.name

  if (typeof name === 'string' && name.trim()) return name.trim()

  return session?.user.email?.split('@')[0] ?? ''
}
