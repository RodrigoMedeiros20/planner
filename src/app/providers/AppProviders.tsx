import { useEffect, useState, type ReactNode } from 'react'
import { Provider, useDispatch } from 'react-redux'
import { SessionProvider, useSession } from '@/entities/session'
import { baseApi } from '@/shared/api/baseApi'
import { makeStore } from '../store/store'

function ResetApiCacheOnUserChange() {
  const { session } = useSession()
  const userId = session?.user.id
  const dispatch = useDispatch()

  useEffect(() => {
    return () => {
      dispatch(baseApi.util.resetApiState())
    }
  }, [userId, dispatch])

  return null
}

type AppProvidersProps = {
  children: ReactNode
}

export function AppProviders({ children }: AppProvidersProps) {
  const [store] = useState(makeStore)

  return (
    <Provider store={store}>
      <SessionProvider>
        <ResetApiCacheOnUserChange />
        {children}
      </SessionProvider>
    </Provider>
  )
}
