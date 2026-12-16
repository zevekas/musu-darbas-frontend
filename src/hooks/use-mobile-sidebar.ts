import { useCallback } from 'react'
import { useLocation, useNavigate, useRouter } from '@tanstack/react-router'

declare module '@tanstack/react-router' {
  interface HistoryState {
    mobileSidebar?: boolean
  }
}

/**
 * Keeps the mobile sidebar's open state in the browser history: opening it adds
 * an entry for the same page, so the phone's back button closes the sidebar
 * instead of changing the page behind it.
 */
export function useMobileSidebar() {
  const router = useRouter()
  const navigate = useNavigate()
  const openMobile = useLocation({
    select: (location) => location.state.mobileSidebar === true,
  })

  const onOpenMobileChange = useCallback(
    (open: boolean) => {
      if (open === openMobile) return

      if (open) {
        void navigate({
          to: '.',
          search: true,
          state: { mobileSidebar: true },
          resetScroll: false,
        })
      } else {
        router.history.back()
      }
    },
    [openMobile, navigate, router],
  )

  return { openMobile, onOpenMobileChange }
}
