import type { RouteObject } from 'react-router'
import { BoardsPage } from '@/pages/boards'
import { HomePage } from '@/pages/home'
import { SettingsPage } from '@/pages/settings'
import { SignInPage } from '@/pages/sign-in'
import { SignUpPage } from '@/pages/sign-up'
import { routePaths } from '@/shared/config/routes'
import { AppLayout } from '../layouts/AppLayout'
import { AuthLayout } from '../layouts/AuthLayout'
import { ProtectedRoute, PublicOnlyRoute } from './guards'
import { BoardPage } from '@/pages/board'

export const routes: RouteObject[] = [
  {
    element: <PublicOnlyRoute />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          { path: routePaths.signIn, element: <SignInPage /> },
          { path: routePaths.signUp, element: <SignUpPage /> },
        ],
      },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: routePaths.home,
        element: <AppLayout />,
        children: [
          { index: true, element: <HomePage /> },
          { path: routePaths.boards, element: <BoardsPage /> },
          { path: routePaths.board, element: <BoardPage /> },
          { path: routePaths.settings, element: <SettingsPage /> },
        ],
      },
    ],
  },
]
