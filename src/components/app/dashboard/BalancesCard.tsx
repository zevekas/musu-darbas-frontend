import { useTranslation } from 'react-i18next'
import { Card } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'
import { formatSigned } from '#/lib/format'
import type { RoomMemberBalance } from '#/hooks/use-room-members'

type BalancesCardProps = {
  balances: RoomMemberBalance[] | undefined
  balancesLoading: boolean
  balancesError: boolean
}

/** Who owes what in the shared expenses. Member list and invites live in the sidebar. */
export function BalancesCard({
  balances,
  balancesLoading,
  balancesError,
}: BalancesCardProps) {
  const { t, i18n } = useTranslation()
  const me = balances?.find((m) => m.isCurrentUser)
  const others = balances?.filter((m) => m !== me) ?? []

  const caption = (balance: number) =>
    balance > 0
      ? t('dashboard.balances.claimable')
      : balance < 0
        ? t('dashboard.balances.debt')
        : t('dashboard.balances.settled')

  const tone = (balance: number) =>
    balance > 0
      ? 'text-emerald-700'
      : balance < 0
        ? 'text-foreground'
        : 'text-muted-foreground'

  return (
    <Card className="gap-0 p-5">
      <h2 className="text-base font-semibold">
        {t('dashboard.balances.title')}
      </h2>

      {balancesLoading && <Skeleton className="mt-5 h-64" />}
      {balancesError && (
        <p role="alert" className="mt-5 text-sm text-destructive">
          {t('common.error')}
        </p>
      )}

      {balances && (
        <>
          {me && (
            <div className="mt-5 rounded-xl bg-primary/10 p-4">
              <p className="text-sm text-primary">
                {t('dashboard.balances.yourBalance')}
              </p>
              <p className="mt-1 flex items-baseline gap-2">
                <span className="text-2xl font-semibold tabular-nums text-primary">
                  {formatSigned(me.balance, i18n.language)}
                </span>
                <span className="text-sm text-primary">
                  {caption(me.balance)}
                </span>
              </p>
            </div>
          )}

          {others.length > 0 && (
            <ul className="mt-4 space-y-4">
              {others.map((m) => (
                <li key={m.userId} className="flex items-center gap-3">
                  <span
                    aria-hidden
                    className="flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-medium"
                  >
                    {m.username.charAt(0).toUpperCase()}
                  </span>
                  <p className="min-w-0 flex-1 truncate text-sm font-medium">
                    {m.username}
                  </p>
                  <div className="text-right">
                    <p
                      className={cn(
                        'text-sm font-semibold tabular-nums',
                        tone(m.balance),
                      )}
                    >
                      {formatSigned(m.balance, i18n.language)}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {caption(m.balance)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </Card>
  )
}
