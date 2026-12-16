import {
  createFileRoute,
  Navigate,
  Outlet,
  useChildMatches,
} from '@tanstack/react-router'
import { useAuth } from '@clerk/react'
import { useUserData } from '#/hooks/use-user-data.ts'
import { UserDataForm } from '#/components/app/UserDataForm.tsx'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useMobileSidebar } from '#/hooks/use-mobile-sidebar'
import { AppHeader } from '#/components/app/AppHeader'
import AppSidebar from '#/components/app/AppSidebar'
import { SidebarInset, SidebarProvider } from '#/components/ui/sidebar'
import { PageError } from '#/components/PageError'
import { PageLoader } from '#/components/PageLoader'
import { Header } from '#/components/Header'
import { Footer } from '#/components/Footer'

export const Route = createFileRoute('/app')({ component: AppLayout })

function AppLayout() {
  const { t } = useTranslation()
  const { isSignedIn, isLoaded } = useAuth()
  const { getUserData, saveUserData } = useUserData()
  const pageId = useChildMatches({
    select: (matches) => matches.at(0)?.routeId,
  })
  const mobileSidebar = useMobileSidebar()
  const [error, setError] = useState<string | null>(null)

  const { data, isPending, isError } = getUserData

  if (isLoaded && !isSignedIn) return <Navigate to="/" />
  if (!isLoaded || isPending) return <PageLoader />
  if (isError) return <PageError onRetry={() => void getUserData.refetch()} />

  return (
    <div className="flex flex-col justify-between min-h-screen w-full">
      {!data.username ? (
        <>
          <Header showDashboardLink={false} />
          <UserDataForm
            mode="onboarding"
            submitting={saveUserData.isPending}
            error={error}
            onSubmit={(values) => {
              setError(null)
              saveUserData.mutate(
                {
                  username: values.username,
                  dorm: values.dormId,
                  room: values.roomNumber,
                },
                {
                  onError: () => setError(t('auth.profile.edit.saveError')),
                },
              )
            }}
          />
          <Footer />
        </>
      ) : (
        <SidebarProvider {...mobileSidebar}>
          <AppSidebar />
          {/* min-w-0: let the content shrink next to the sidebar instead of overflowing (truncated text would otherwise set its min width) */}
          <SidebarInset className="min-h-svh min-w-0">
            <AppHeader />
            {/* key: replays the fade when the page changes */}
            <div
              key={pageId}
              className="flex-1 animate-in p-4 duration-200 fade-in-0 motion-reduce:animate-none"
            >
              <Outlet />
            </div>
            <Footer />
          </SidebarInset>
        </SidebarProvider>
      )}
    </div>
  )
}
