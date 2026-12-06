import { useTranslation } from 'react-i18next'
import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { PRODUCT_STATUSES } from '#/hooks/use-products'
import type { ProductStatus } from '#/hooks/use-products'

type StatusInputProps = {
  status: ProductStatus
  onStatusChange: (status: ProductStatus) => void
}

const STATUS_STYLE: Record<ProductStatus, { fill: string; segments: number }> =
  {
    FULL: {
      fill: 'bg-emerald-500',
      segments: 4,
    },
    HALF: {
      fill: 'bg-sky-500',
      segments: 2,
    },
    QUARTER: {
      fill: 'bg-amber-500',
      segments: 1,
    },
    EMPTY: {
      fill: 'bg-red-500',
      segments: 0,
    },
  }

export function StatusInput({ status, onStatusChange }: StatusInputProps) {
  const { t } = useTranslation()

  return (
    <div className="space-y-2">
      <p className="text-sm font-medium">
        {t('updateStock.preview.newStatus')}
      </p>

      <div className="grid grid-cols-2 gap-3">
        {PRODUCT_STATUSES.map((value) => {
          const style = STATUS_STYLE[value]
          const selected = status === value

          return (
            <button
              key={value}
              type="button"
              aria-pressed={selected}
              onClick={() => onStatusChange(value)}
              className={cn(
                'space-y-3 border p-3 text-left',
                selected ? 'border-primary bg-primary/5' : 'hover:bg-muted',
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-medium">
                  {t(`dashboard.status.${value}`)}
                </span>

                {selected && <Check className="size-4 shrink-0 text-primary" />}
              </div>

              <div className="flex gap-1">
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
            </button>
          )
        })}
      </div>
    </div>
  )
}
