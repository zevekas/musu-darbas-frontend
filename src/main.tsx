import ReactDOM from 'react-dom/client'
import { createRouter, RouterProvider } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen'
import './i18n'
import { Suspense } from 'react'
import { NotFound } from './components/NotFound'
import { PageError } from './components/PageError'
import { PageLoader } from './components/PageLoader'

const router = createRouter({
  routeTree,
  defaultPreload: 'intent',
  scrollRestoration: true,
  defaultNotFoundComponent: NotFound,
  defaultErrorComponent: () => (
    <PageError onRetry={() => window.location.reload()} />
  ),
})

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

const rootElement = document.getElementById('app')!

if (!rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement)
  root.render(
    <Suspense fallback={<PageLoader />}>
      <RouterProvider router={router} />
    </Suspense>,
  )
}
