import { useTranslation } from 'react-i18next'
import { Package } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { cn } from '@/lib/utils'
import { formatRelativeTime } from '#/lib/format'
import { QuantityInput } from './QuantityInput'
import { StatusInput } from './StatusInput'
import type { ProductStatus } from '#/hooks/use-products'
import type { RoomProduct } from '#/hooks/use-room-products'
import type { useUpdateStockPage } from '#/hooks/app/use-update-stock-page'

type UpdateQuantityCardProps = {
  products: RoomProduct[]
  productsLoading: boolean
  productsError: boolean
  form: ReturnType<typeof useUpdateStockPage>
  onSelectProduct: (id: string) => void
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

export function UpdateQuantityCard({
  products,
  productsLoading,
  productsError,
  form,
  onSelectProduct,
}: UpdateQuantityCardProps) {
  const { t, i18n } = useTranslation()
  const product = form.selectedProduct

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between gap-2">
          <CardTitle>{t('updateStock.form.title')}</CardTitle>

          <span className="bg-muted px-2 py-1 text-xs text-muted-foreground">
            {t('updateStock.form.stockOnly')}
          </span>
        </div>
      </CardHeader>

      <CardContent className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="stock-product">{t('updateStock.form.product')}</Label>

          <Select
            value={form.productId}
            onValueChange={onSelectProduct}
            disabled={productsLoading || productsError}
          >
            <SelectTrigger
              id="stock-product"
              className="h-11 w-full rounded-none"
            >
              <SelectValue
                placeholder={t('updateStock.form.productPlaceholder')}
              >
                {product?.name}
              </SelectValue>
            </SelectTrigger>

            <SelectContent>
              {products.map((item) => (
                <SelectItem key={item.id} value={item.id}>
                  {item.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {productsError && (
            <p className="text-sm text-destructive" role="alert">
              {t('updateStock.errors.loadProducts')}
            </p>
          )}

          {!productsLoading && !productsError && products.length === 0 && (
            <p className="text-sm text-muted-foreground">
              {t('updateStock.errors.noProducts')}
            </p>
          )}
        </div>

        {product && (
          <>
            <div className="flex flex-wrap items-center gap-3 bg-muted p-4">
              <div className="flex size-12 shrink-0 items-center justify-center bg-background">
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

              <div className="min-w-0 flex-1 space-y-1">
                <p className="text-xs text-muted-foreground">
                  {form.isQuantityProduct
                    ? t('updateStock.form.currentQuantity')
                    : t('updateStock.form.currentStatus')}
                </p>

                {form.isQuantityProduct ? (
                  <p className="text-lg font-semibold">
                    {form.currentAmount} {t('updateStock.form.unit')}
                  </p>
                ) : (
                  <div className="flex gap-1">
                    {Array.from({ length: 4 }, (_, index) => (
                      <div
                        key={index}
                        className={cn(
                          'h-2 w-5 rounded-full',
                          index < STATUS_STYLE[product.status].segments
                            ? STATUS_STYLE[product.status].fill
                            : 'bg-background',
                        )}
                      />
                    ))}
                  </div>
                )}
              </div>

              <div className="ml-auto flex flex-col items-end gap-2">
                <span
                  className={cn(
                    'rounded-full px-2 py-1 text-xs font-medium',
                    STATUS_STYLE[product.status].badge,
                  )}
                >
                  {t(`dashboard.status.${product.status}`)}
                </span>

                <p className="text-right text-xs text-muted-foreground">
                  {formatRelativeTime(product.updatedAt, i18n.language)}
                </p>
              </div>
            </div>

            {form.isQuantityProduct && (
              <QuantityInput
                mode={form.mode}
                quantity={form.quantity}
                currentAmount={form.currentAmount}
                isQuantityValid={form.isQuantityValid}
                onModeChange={form.changeMode}
                onQuantityChange={form.setQuantity}
                onAdjustQuantity={form.adjustQuantity}
              />
            )}

            {form.isStatusProduct && (
              <StatusInput
                status={form.status}
                onStatusChange={form.setStatus}
              />
            )}

            <div className="space-y-2">
              <Label htmlFor="stock-reason">
                {t('updateStock.form.reason')}
              </Label>

              <textarea
                id="stock-reason"
                value={form.reason}
                onChange={(e) => form.setReason(e.target.value)}
                placeholder={t('updateStock.form.reasonPlaceholder')}
                rows={3}
                className="w-full resize-y border bg-background p-3 text-sm outline-none focus:border-primary"
              />
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}
