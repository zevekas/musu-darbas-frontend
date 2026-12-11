import { useTranslation } from 'react-i18next'
import { Minus, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'
import { MAX_QUANTITY } from '#/hooks/use-room-products'
import type { UpdateMode } from '#/hooks/app/use-update-stock-page'

type QuantityInputProps = {
  mode: UpdateMode
  quantity: string
  currentAmount: number
  isQuantityValid: boolean
  onModeChange: (mode: UpdateMode) => void
  onQuantityChange: (quantity: string) => void
  onAdjustQuantity: (change: number) => void
}

export function QuantityInput({
  mode,
  quantity,
  currentAmount,
  isQuantityValid,
  onModeChange,
  onQuantityChange,
  onAdjustQuantity,
}: QuantityInputProps) {
  const { t } = useTranslation()

  const min = mode === 'absolute' ? 0 : -currentAmount

  const max = mode === 'absolute' ? MAX_QUANTITY : MAX_QUANTITY - currentAmount

  return (
    <div className="space-y-4">
      <div className="inline-flex max-w-full gap-1 bg-muted p-1">
        <Button
          type="button"
          variant="ghost"
          aria-pressed={mode === 'absolute'}
          onClick={() => onModeChange('absolute')}
          className={cn(
            'h-8 px-3 text-[11.5px] whitespace-normal',
            mode === 'absolute'
              ? 'bg-background text-primary shadow-sm'
              : 'text-muted-foreground',
          )}
        >
          {t('updateStock.form.absoluteMode')}
        </Button>

        <Button
          type="button"
          variant="ghost"
          aria-pressed={mode === 'delta'}
          onClick={() => onModeChange('delta')}
          className={cn(
            'h-8 px-3 text-[11.5px] whitespace-normal',
            mode === 'delta'
              ? 'bg-background text-primary shadow-sm'
              : 'text-muted-foreground',
          )}
        >
          {t('updateStock.form.deltaMode')}
        </Button>
      </div>

      <div className="space-y-2">
        <Label htmlFor="stock-quantity">
          {mode === 'absolute'
            ? t('updateStock.form.remaining')
            : t('updateStock.form.change')}
        </Label>

        <div
          className={cn(
            'flex items-center gap-2 border p-3',
            'focus-within:border-primary',
            !isQuantityValid && 'border-destructive',
          )}
        >
          <Button
            type="button"
            variant="secondary"
            size="icon"
            aria-label={t('updateStock.form.decrease')}
            disabled={Number(quantity) <= min}
            onClick={() => onAdjustQuantity(-1)}
          >
            <Minus />
          </Button>

          <Input
            id="stock-quantity"
            type="text"
            inputMode="numeric"
            value={
              mode === 'delta' && Number(quantity) > 0
                ? `+${quantity.replace(/^\+/, '')}`
                : quantity
            }
            onChange={(e) => {
              const value = e.target.value

              if (/^[+-]?\d*$/.test(value)) {
                onQuantityChange(value.replace(/^\+/, ''))
              }
            }}
            aria-invalid={!isQuantityValid}
            className="min-w-0 flex-1 border-0 bg-transparent text-center text-xl font-semibold shadow-none ring-0 focus-visible:ring-0"
          />

          <span className="text-xs text-muted-foreground">
            {t('updateStock.form.unit')}
          </span>

          <Button
            type="button"
            variant="secondary"
            size="icon"
            aria-label={t('updateStock.form.increase')}
            disabled={Number(quantity) >= max}
            onClick={() => onAdjustQuantity(1)}
          >
            <Plus />
          </Button>
        </div>

        <p className="text-xs text-muted-foreground">
          {mode === 'absolute'
            ? t('updateStock.form.absoluteHint')
            : t('updateStock.form.deltaHint')}
        </p>

        {!isQuantityValid && (
          <p className="text-sm text-destructive" role="alert">
            {mode === 'absolute'
              ? t('updateStock.errors.invalidQuantity')
              : t('updateStock.errors.invalidDelta')}
          </p>
        )}
      </div>
    </div>
  )
}
