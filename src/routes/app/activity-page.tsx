import { useState } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { ArrowLeft } from 'lucide-react'
import { useRoomActivity } from '#/hooks/use-room-activity'
import type { ActivityItem } from '#/hooks/use-room-activity'
import { SortCard } from '#/components/app/activityPage/SortCard'
import type { ActivitySort } from '#/components/app/activityPage/SortCard'
import { FeedCard } from '#/components/app/activityPage/FeedCard'

export const Route = createFileRoute('/app/activity-page')({
  component: Activity,
})

const byDate = (a: ActivityItem, b: ActivityItem) =>
  new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()

const SORTERS: Record<
  ActivitySort,
  (a: ActivityItem, b: ActivityItem) => number
> = {
  NEWEST: byDate,
  OLDEST: (a, b) => byDate(b, a),
  USER: (a, b) => a.username.localeCompare(b.username) || byDate(a, b),
  TYPE: (a, b) => a.kind.localeCompare(b.kind) || byDate(a, b),
}

function Activity() {
  const { t } = useTranslation()
  const activity = useRoomActivity()
  const [sort, setSort] = useState<ActivitySort>('NEWEST')

  const items = [...(activity.data ?? [])].sort(SORTERS[sort])

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Link
          to="/app/add-purchase"
          className="inline-flex items-center gap-2 text-[13px] leading-none font-medium text-muted-foreground hover:text-foreground uppercase"
        >
          <ArrowLeft className="size-3.5 shrink-0" />
          <span>{t('activity.back')}</span>
        </Link>

        <h1 className="text-2xl font-medium">{t('activity.title')}</h1>
        <p className="text-sm text-muted-foreground">
          {t('activity.description')}
        </p>
      </div>

      <SortCard sort={sort} onSortChange={setSort} />

      {activity.isError ? (
        <p role="alert" className="text-sm text-destructive">
          {t('activity.errors.loadFailed')}
        </p>
      ) : (
        <FeedCard items={items} isPending={activity.isPending} />
      )}
    </div>
  )
}
