import { Link, useMatchRoute } from '@tanstack/react-router'
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarGroup,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  useSidebar,
} from '../ui/sidebar'
import {
  Boxes,
  PackagePlus,
  LayoutDashboard,
  ShoppingCart,
  Newspaper,
  X,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '../ui/button'
import { SidebarMembers } from './sidebar/SidebarMembers'

export default function AppSidebar() {
  const { t } = useTranslation()
  const matchRoute = useMatchRoute()
  const { isMobile, setOpenMobile } = useSidebar()

  const mainNav = [
    { label: t('nav.dashboard'), icon: LayoutDashboard, to: '/app' },
    {
      label: t('nav.addPurchase'),
      icon: ShoppingCart,
      to: '/app/add-purchase',
    },
    { label: t('nav.updateStock'), icon: Boxes, to: '/app/update-stock' },
    {
      label: t('nav.newProduct'),
      icon: PackagePlus,
      to: '/app/create-product',
    },
    {
      label: t('nav.activityPage'),
      icon: Newspaper,
      to: '/app/activity-page',
    },
  ] as const

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2 px-2 py-1.5">
          {/* Mock logo, replace with the real one later */}
          <div className="bg-primary text-primary-foreground flex size-8 items-center justify-center text-sm font-bold">
            B
          </div>
          <span className="text-sm font-semibold">BarakOK</span>
          {isMobile && (
            <Button
              variant="ghost"
              size="icon"
              className="ml-auto"
              aria-label={t('nav.sidebar.close')}
              onClick={() => setOpenMobile(false)}
            >
              <X />
            </Button>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            {mainNav.map((item) => {
              const isActive = !!matchRoute({ to: item.to })

              return (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton asChild isActive={isActive}>
                    {/* The open mobile sidebar is its own history entry (see
                        useMobileSidebar): navigating replaces it, which also
                        closes the sidebar. Already on the page: just close it */}
                    <Link
                      to={item.to}
                      activeOptions={{ exact: true }}
                      replace={isMobile}
                      onClick={(e) => {
                        if (!isMobile || !isActive) return
                        e.preventDefault()
                        setOpenMobile(false)
                      }}
                    >
                      <item.icon />
                      <span>{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              )
            })}
          </SidebarMenu>
        </SidebarGroup>

        <SidebarMembers />
      </SidebarContent>
    </Sidebar>
  )
}
