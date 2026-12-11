import { cn } from '@/lib/utils'
import { statusStyle } from '#/lib/stock-styles'
import type { ProductStatus } from '#/hooks/use-products'

const SEGMENTS = [0, 1, 2, 3]

type StatusBarProps = {
  status: ProductStatus | null
  label?: string
  className?: string
  /** Size of each segment, defaults to a fixed 20×8 px pill */
  segmentClassName?: string
  /** Colour of the unfilled segments */
  emptyClassName?: string
}

/** 4-segment bar showing a STATUS product's level (FULL = 4, HALF = 2, …). */
export function StatusBar({
  status,
  label,
  className,
  segmentClassName = 'h-2 w-5',
  emptyClassName = 'bg-muted',
}: StatusBarProps) {
  const { fill, segments } = statusStyle(status)

  return (
    <div
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn('flex gap-1', className)}
    >
      {SEGMENTS.map((i) => (
        <span
          key={i}
          className={cn(
            'rounded-full',
            segmentClassName,
            i < segments ? fill : emptyClassName,
          )}
        />
      ))}
    </div>
  )
}
