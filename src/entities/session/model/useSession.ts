import { use } from 'react'
import { SessionContext } from './SessionContext'

export function useSession() {
  const context = use(SessionContext)

  if (!context) {
    throw new Error('useSession must be used inside SessionProvider.')
  }

  return context
}
