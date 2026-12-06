import { useTranslation } from 'react-i18next'
import { ArrowRight, Package, ShoppingCart } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { ActivityItem } from '#/hooks/use-room-activity'
import type { ProductStatus } from '#/hooks/use-products'

type FeedCardProps = {
  items: ActivityItem[]
  isPending: boolean
}

export function FeedCard({ items, isPending }: FeedCardProps) {
  const { t, i18n } = useTranslation()

  function formatDate(iso: string) {
    return new Date(iso).toLocaleString(i18n.language, {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  function formatMoney(value: number) {
    return new Intl.NumberFormat(i18n.language, {
      style: 'currency',
      currency: 'EUR',
    }).format(value)
  }

  function formatStockValue(value: number | ProductStatus) {
    return typeof value === 'number'
      ? String(value)
      : t(`createProduct.statusOptions.${value}`)
  }

  return (
    <Card className="bg-transparent py-0 ring-0 sm:bg-card sm:py-(--card-spacing) sm:ring-1">
      <CardHeader className="px-0 sm:px-(--card-spacing)">
        <CardTitle>{t('activity.list.title')}</CardTitle>
      </CardHeader>

      <CardContent className="px-0 sm:px-(--card-spacing)">
        {isPending && (
          <p className="text-xs text-muted-foreground">
            {t('activity.list.loading')}
          </p>
        )}

        {!isPending && items.length === 0 && (
          <p className="text-xs text-muted-foreground">
            {t('activity.list.empty')}
          </p>
        )}

        <ul className="space-y-2">
          {items.map((item) => (
            <li key={item.id} className="flex items-start gap-3 border p-4">
              {item.kind === 'STOCK_UPDATE' ? (
                <Package className="mt-0.5 size-5 shrink-0 text-muted-foreground" />
              ) : (
                <ShoppingCart className="mt-0.5 size-5 shrink-0 text-muted-foreground" />
              )}

              <div className="min-w-0 flex-1 space-y-1">
                <span className="block text-xs font-medium text-foreground">
                  {t(`activity.kind.${item.kind}`)}
                </span>

                {item.kind === 'STOCK_UPDATE' ? (
                  <p className="flex flex-wrap items-center gap-1 text-xs">
                    <strong>{item.username}</strong>
                    <span>{t('activity.item.updated')}</span>
                    <strong>{item.productName}</strong>:
                    <span className="text-muted-foreground">
                      {formatStockValue(item.from)}
                    </span>
                    <ArrowRight className="size-3 shrink-0" />
                    <strong>{formatStockValue(item.to)}</strong>
                  </p>
                ) : (
                  <>
                    <p className="text-xs">
                      <strong>{item.username}</strong>{' '}
                      {t('activity.item.purchased')}: {item.description}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {t('activity.item.total')}: {formatMoney(item.total)} ·{' '}
                      {t('activity.item.perPerson')}:{' '}
                      {formatMoney(item.perPerson)}
                    </p>
                  </>
                )}

                <p className="text-xs text-muted-foreground">
                  {formatDate(item.createdAt)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
