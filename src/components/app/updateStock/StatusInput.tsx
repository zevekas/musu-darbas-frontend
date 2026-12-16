import { useTranslation } from 'react-i18next'
import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { PRODUCT_STATUSES } from '#/hooks/use-products'
import type { ProductStatus } from '#/hooks/use-products'
import { StatusBar } from '#/components/app/StatusBar'

type StatusInputProps = {
  status: ProductStatus
  onStatusChange: (status: ProductStatus) => void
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
          const selected = status === value

          return (
            <button
              key={value}
              type="button"
              aria-pressed={selected}
              onClick={() => onStatusChange(value)}
              className={cn(
                'space-y-3 border p-3 text-left transition-colors',
                selected ? 'border-primary bg-primary/5' : 'hover:bg-muted',
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-medium">
                  {t(`dashboard.status.${value}`)}
                </span>

                {selected && <Check className="size-4 shrink-0 text-primary" />}
              </div>

              <StatusBar status={value} />
            </button>
          )
        })}
      </div>
    </div>
  )
}
