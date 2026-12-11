import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ChevronDown, ChevronUp, UserPlus } from 'lucide-react'
import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuSkeleton,
} from '@/components/ui/sidebar'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useRoomMembers } from '#/hooks/use-room-members'
import { useUser } from '@clerk/react'

const MAX_VISIBLE = 4
const LIST_ID = 'sidebar-members-list'

export function SidebarMembers() {
  const { t } = useTranslation()

  const { user } = useUser()
  const myImageUrl = user?.hasImage ? user.imageUrl : undefined

  const { data: members, isPending, isError } = useRoomMembers()
  const [expanded, setExpanded] = useState(false)

  // Current user first, the rest keep the backend order
  const sorted = members
    ? [...members].sort(
        (a, b) => Number(b.isCurrentUser) - Number(a.isCurrentUser),
      )
    : []

  // Hiding a single member saves nothing: the toggle row is as tall as the member row
  const collapsible = sorted.length > MAX_VISIBLE + 1
  const visible =
    collapsible && !expanded ? sorted.slice(0, MAX_VISIBLE) : sorted
  const hiddenCount = sorted.length - MAX_VISIBLE

  return (
    <SidebarGroup>
      <div className="border border-sidebar-border bg-background">
        {/* Header */}
        <div className="flex h-9 items-center justify-between px-3 text-xs uppercase tracking-wide text-muted-foreground">
          <span>{t('nav.sidebar.members.title')}</span>
          {members && <span className="tabular-nums">{members.length}</span>}
        </div>

        {/* List */}
        <SidebarMenu id={LIST_ID} className="px-1 pb-1">
          {isPending &&
            Array.from({ length: 3 }, (_, i) => (
              <SidebarMenuItem key={i}>
                <SidebarMenuSkeleton showIcon />
              </SidebarMenuItem>
            ))}

          {isError && (
            <li className="px-2 py-1 text-xs text-muted-foreground">
              {t('common.error')}
            </li>
          )}

          {visible.map((m) => (
            <SidebarMenuItem key={m.userId}>
              <div className="flex h-8 items-center gap-2 px-2 text-xs">
                <MemberAvatar
                  name={m.username}
                  imageUrl={m.isCurrentUser ? myImageUrl : undefined}
                />
                <span
                  className={cn('truncate', m.isCurrentUser && 'font-medium')}
                >
                  {m.username}
                </span>
                {m.isCurrentUser && (
                  <span className="shrink-0 text-[11px] text-muted-foreground">
                    {t('nav.sidebar.members.you')}
                  </span>
                )}
              </div>
            </SidebarMenuItem>
          ))}

          {collapsible && (
            <SidebarMenuItem>
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls={LIST_ID}
                onClick={() => setExpanded((v) => !v)}
                className="flex h-8 w-full items-center gap-1 px-2 text-xs text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 focus-visible:ring-sidebar-ring outline-hidden"
              >
                {expanded ? (
                  <>
                    <ChevronUp className="size-3.5" aria-hidden />
                    {t('nav.sidebar.members.showLess')}
                  </>
                ) : (
                  <>
                    <ChevronDown className="size-3.5" aria-hidden />
                    {t('nav.sidebar.members.more', { count: hiddenCount })}
                  </>
                )}
              </button>
            </SidebarMenuItem>
          )}
        </SidebarMenu>

        {/* Footer */}
        <div className="border-t border-sidebar-border p-2">
          <Button
            variant="outline"
            size="sm"
            className="w-full"
            // Wired up in the invite commit
            disabled
          >
            <UserPlus aria-hidden />
            {t('nav.sidebar.members.invite')}
          </Button>
        </div>
      </div>
    </SidebarGroup>
  )
}

function MemberAvatar({ name, imageUrl }: { name: string; imageUrl?: string }) {
  const [failed, setFailed] = useState(false)

  if (imageUrl && !failed) {
    return (
      <img
        src={imageUrl}
        // Decorative: the name is right next to it
        alt=""
        onError={() => setFailed(true)}
        className="size-6 shrink-0 rounded-full object-cover"
      />
    )
  }

  return (
    <span
      aria-hidden
      className="flex size-6 shrink-0 items-center justify-center rounded-full bg-secondary text-[11px] font-medium"
    >
      {name.charAt(0).toUpperCase()}
    </span>
  )
}
