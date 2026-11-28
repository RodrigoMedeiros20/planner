import { useTranslation } from 'react-i18next'
import { Navigate, Outlet, useLocation, type Location } from 'react-router'
import { LoaderCircle } from 'lucide-react'
import { useSession } from '@/entities/session'
import { routePaths } from '@/shared/config/routes'

type RedirectState = {
  from?: Location
}

function FullScreenLoader() {
  const { t } = useTranslation()

  return (
    <div
      role="status"
      aria-label={t('common.loading')}
      className="text-primary flex min-h-screen items-center justify-center"
    >
      <LoaderCircle className="size-8 animate-spin" aria-hidden="true" />
    </div>
  )
}

export function ProtectedRoute() {
  const { session, isLoading } = useSession()
  const location = useLocation()

  if (isLoading) return <FullScreenLoader />

  if (!session) {
    return (
      <Navigate
        to={routePaths.signIn}
        replace
        state={{ from: location } satisfies RedirectState}
      />
    )
  }

  return <Outlet />
}

export function PublicOnlyRoute() {
  const { session, isLoading } = useSession()
  const location = useLocation()

  if (isLoading) return <FullScreenLoader />

  if (session) {
    const state = location.state as RedirectState | null
    return <Navigate to={state?.from?.pathname ?? routePaths.home} replace />
  }

  return <Outlet />
}
