import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { applyTheme } from '@/features/change-theme'
import '@fontsource-variable/plus-jakarta-sans'
import '@/shared/config/i18n'
import './styles/index.css'
import { AppProviders } from './providers/AppProviders'
import { routes } from './router/routes'

applyTheme()

const router = createBrowserRouter(routes)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppProviders>
      <RouterProvider router={router} />
    </AppProviders>
  </StrictMode>,
)
