import { createFileRoute, Navigate, Outlet } from '@tanstack/react-router'
import { useAuth } from '@clerk/react'
import { useUserData } from '#/hooks/use-user-data.ts'
import { UserDataForm } from '#/components/app/UserDataForm.tsx'
import { useState } from 'react'
import { useMobileSidebar } from '#/hooks/use-mobile-sidebar'
import { AppHeader } from '#/components/app/AppHeader'
import AppSidebar from '#/components/app/AppSidebar'
import { SidebarInset, SidebarProvider } from '#/components/ui/sidebar'
import { Header } from '#/components/Header'
import { Footer } from '#/components/Footer'

export const Route = createFileRoute('/app')({ component: AppLayout })

function AppLayout() {
  const { isSignedIn, isLoaded } = useAuth()
  const { getUserData, saveUserData } = useUserData()
  const mobileSidebar = useMobileSidebar()
  const [error, setError] = useState<string | null>(null)

  const { data, isPending, isError } = getUserData

  if (!isLoaded) return <div>Loading...</div>
  if (!isSignedIn) return <Navigate to="/" />

  if (isPending) return <div>Loading user data...</div>
  if (isError) return <div>An error occurred</div>

  return (
    <div className="flex flex-col justify-between min-h-screen w-full">
      {!data.username ? (
        <>
          <Header />
          <UserDataForm
            mode="edit"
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
                  onError: () => setError('Could not save'),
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
            <div className="flex-1 p-4">
              <Outlet />
            </div>
            <Footer />
          </SidebarInset>
        </SidebarProvider>
      )}
    </div>
  )
}
