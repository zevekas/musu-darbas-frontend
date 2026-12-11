import { useTranslation } from 'react-i18next'
import { ArrowRight, Package } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import type { ProductStatus } from '#/hooks/use-products'
import type { useUpdateStockPage } from '#/hooks/app/use-update-stock-page'

type ChangePreviewCardProps = {
  form: ReturnType<typeof useUpdateStockPage>
}

const STATUS_STYLE: Record<
  ProductStatus,
  { badge: string; fill: string; segments: number }
> = {
  FULL: {
    badge: 'bg-emerald-50 text-emerald-700',
    fill: 'bg-emerald-500',
    segments: 4,
  },
  HALF: {
    badge: 'bg-sky-50 text-sky-700',
    fill: 'bg-sky-500',
    segments: 2,
  },
  QUARTER: {
    badge: 'bg-amber-50 text-amber-700',
    fill: 'bg-amber-500',
    segments: 1,
  },
  EMPTY: {
    badge: 'bg-red-50 text-red-700',
    fill: 'bg-red-500',
    segments: 0,
  },
}

function StatusPreview({
  status,
  alignRight = false,
}: {
  status: ProductStatus
  alignRight?: boolean
}) {
  const { t } = useTranslation()
  const style = STATUS_STYLE[status]

  return (
    <div className="space-y-2">
      <p className="font-semibold">{t(`dashboard.status.${status}`)}</p>

      <div
        className={cn(
          'flex gap-1',
          alignRight ? 'justify-end' : 'justify-start',
        )}
      >
        {Array.from({ length: 4 }, (_, index) => (
          <div
            key={index}
            className={cn(
              'h-2 w-5 rounded-full',
              index < style.segments ? style.fill : 'bg-muted',
            )}
          />
        ))}
      </div>
    </div>
  )
}

export function ChangePreviewCard({ form }: ChangePreviewCardProps) {
  const { t } = useTranslation()
  const product = form.selectedProduct

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('updateStock.preview.title')}</CardTitle>
      </CardHeader>

      <CardContent className="space-y-5">
        {!product ? (
          <p className="text-sm text-muted-foreground">
            {t('updateStock.preview.selectProduct')}
          </p>
        ) : (
          <>
            <div className="flex items-center gap-3">
              <div className="flex size-12 shrink-0 items-center justify-center bg-muted">
                {product.imageUrl ? (
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="size-full object-cover"
                  />
                ) : (
                  <Package className="size-6 text-muted-foreground" />
                )}
              </div>

              <p className="min-w-0 break-words font-medium">{product.name}</p>
            </div>

            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 border-t pt-5">
              <div className="min-w-0 space-y-2">
                <p className="text-xs uppercase text-muted-foreground">
                  {t('updateStock.preview.current')}
                </p>

                {form.isQuantityProduct ? (
                  <p className="break-all text-2xl font-semibold">
                    {form.currentAmount}{' '}
                    <span className="text-sm font-normal">
                      {t('updateStock.form.unit')}
                    </span>
                  </p>
                ) : (
                  <StatusPreview status={product.status} />
                )}
              </div>

              <ArrowRight className="size-5 justify-self-center text-muted-foreground" />

              <div className="min-w-0 space-y-2 text-right">
                <p className="text-xs uppercase text-muted-foreground">
                  {form.isQuantityProduct
                    ? t('updateStock.preview.newQuantity')
                    : t('updateStock.preview.newStatus')}
                </p>

                {form.isQuantityProduct ? (
                  <p className="break-all text-2xl font-semibold text-primary">
                    {form.isQuantityValid ? form.newAmount : '—'}{' '}
                    <span className="text-sm font-normal">
                      {t('updateStock.form.unit')}
                    </span>
                  </p>
                ) : (
                  <StatusPreview status={form.status} alignRight />
                )}
              </div>
            </div>

            {form.isQuantityProduct && form.newStatus && (
              <div className="flex items-center justify-between gap-2 border-t pt-4">
                <span className="text-xs text-muted-foreground">
                  {t('updateStock.preview.newStatus')}
                </span>

                <span
                  className={cn(
                    'rounded-full px-2 py-1 text-xs font-medium',
                    STATUS_STYLE[form.newStatus].badge,
                  )}
                >
                  {t(`dashboard.status.${form.newStatus}`)}
                </span>
              </div>
            )}
          </>
        )}
      </CardContent>
    </Card>
  )
}
