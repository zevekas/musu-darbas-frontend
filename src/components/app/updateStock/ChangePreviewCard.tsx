import { useTranslation } from 'react-i18next'
import { ArrowRight, Package } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import type { ProductStatus } from '#/hooks/use-products'
import type { useUpdateStockPage } from '#/hooks/app/use-update-stock-page'
import { LEVEL_BADGE } from '#/lib/stock-styles'
import { StatusBar } from '#/components/app/StatusBar'

type ChangePreviewCardProps = {
  form: ReturnType<typeof useUpdateStockPage>
}

function StatusPreview({
  status,
  alignRight = false,
}: {
  status: ProductStatus
  alignRight?: boolean
}) {
  const { t } = useTranslation()

  return (
    <div className="space-y-2">
      <p className="font-semibold">{t(`dashboard.status.${status}`)}</p>

      <StatusBar
        status={status}
        className={alignRight ? 'justify-end' : 'justify-start'}
      />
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
                  <StatusPreview status={product.status ?? 'EMPTY'} />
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

            {form.isQuantityProduct && form.newLevel && (
              <div className="flex items-center justify-between gap-2 border-t pt-4">
                <span className="text-xs text-muted-foreground">
                  {t('updateStock.preview.newStatus')}
                </span>

                <span
                  className={cn(
                    'rounded-full px-2 py-1 text-xs font-medium',
                    LEVEL_BADGE[form.newLevel],
                  )}
                >
                  {t(`dashboard.stock.stockLevel.${form.newLevel}`)}
                </span>
              </div>
            )}
          </>
        )}
      </CardContent>
    </Card>
  )
}
