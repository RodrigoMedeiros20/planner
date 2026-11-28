import { useEffect, useState, type ReactNode } from 'react'
import { supabase } from '@/shared/api/supabase'
import { SessionContext, type SessionState } from './SessionContext'

type SessionProviderProps = {
  children: ReactNode
}

export function SessionProvider({ children }: SessionProviderProps) {
  const [state, setState] = useState<SessionState>({
    session: null,
    isLoading: true,
  })

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setState({ session, isLoading: false })
    })

    return () => data.subscription.unsubscribe()
  }, [])

  return <SessionContext value={state}>{children}</SessionContext>
}
