import { useTranslation } from 'react-i18next'
import { X } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { decimalSeparator, formatAmount } from '#/lib/format'
import type {
  ItemField,
  PurchaseItemDraft,
} from '#/hooks/app/use-add-purchase-page'
import type { Product } from '#/hooks/use-products'

type PurchaseItemRowProps = {
  item: PurchaseItemDraft
  products: Product[]
  productsLoading: boolean
  canRemove: boolean
  onChange: (field: ItemField, value: string) => void
  onRemove: () => void
}

export function PurchaseItemRow({
  item,
  products,
  productsLoading,
  canRemove,
  onChange,
  onRemove,
}: PurchaseItemRowProps) {
  const { t, i18n } = useTranslation()

  const selected = products.find((p) => p.id === item.productId)
  const isStatusProduct = selected?.type === 'STATUS'

  return (
    <div className="grid grid-cols-2 gap-3 border p-3 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)_2.25rem] sm:items-end sm:gap-4 sm:border-0 sm:p-0">
      <div className="col-span-2 space-y-1.5 sm:col-span-1 sm:space-y-0">
        <div className="flex items-center justify-between sm:block">
          <Label htmlFor={`product-${item.id}`} className="sm:sr-only">
            {t('addPurchase.items.product')}
          </Label>

          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            onClick={onRemove}
            disabled={!canRemove}
            aria-label={t('addPurchase.items.remove')}
            className="text-muted-foreground sm:hidden"
          >
            <X />
          </Button>
        </div>

        <Select
          value={item.productId}
          onValueChange={(value) => onChange('productId', value)}
          disabled={productsLoading}
        >
          <SelectTrigger id={`product-${item.id}`} className="w-full">
            <SelectValue
              placeholder={
                productsLoading
                  ? t('common.loading')
                  : t('addPurchase.items.productPlaceholder')
              }
            >
              {selected?.name}
            </SelectValue>
          </SelectTrigger>

          <SelectContent>
            {products.map((product) => (
              <SelectItem key={product.id} value={product.id}>
                {product.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {isStatusProduct ? (
        // Not countable: no quantity, buying it sets the product to FULL
        <div className="space-y-1.5 sm:space-y-0">
          <span className="text-sm font-medium sm:hidden">
            {t('addPurchase.items.quantity')}
          </span>
          <p className="flex h-9 items-center text-sm text-muted-foreground">
            {t('addPurchase.items.setsToFull')}
          </p>
        </div>
      ) : (
        <div className="space-y-1.5 sm:space-y-0">
          <Label htmlFor={`quantity-${item.id}`} className="sm:sr-only">
            {t('addPurchase.items.quantity')}
          </Label>
          <Input
            id={`quantity-${item.id}`}
            type="number"
            inputMode="numeric"
            min="1"
            step="1"
            placeholder="0"
            value={item.quantity}
            onChange={(e) => onChange('quantity', e.target.value)}
          />
        </div>
      )}

      <div className="space-y-1.5 sm:space-y-0">
        <Label htmlFor={`line-total-${item.id}`} className="sm:sr-only">
          {t('addPurchase.items.amount')}
        </Label>
        <Input
          id={`line-total-${item.id}`}
          // Not type="number": that one uses the browser's language for the
          // decimal separator, not the app's. Both "," and "." can be typed
          type="text"
          inputMode="decimal"
          autoComplete="off"
          placeholder={formatAmount(0, i18n.language)}
          value={item.lineTotal.replace('.', decimalSeparator(i18n.language))}
          onChange={(e) => {
            const value = e.target.value.trim().replace(',', '.')

            if (/^\d{0,7}(\.\d{0,2})?$/.test(value))
              onChange('lineTotal', value)
          }}
        />
      </div>

      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={onRemove}
        disabled={!canRemove}
        aria-label={t('addPurchase.items.remove')}
        className="hidden sm:inline-flex"
      >
        <X />
      </Button>
    </div>
  )
}
