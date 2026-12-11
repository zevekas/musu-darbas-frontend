import type { ProductStatus } from '#/hooks/use-products'
import type { StockLevel } from '#/hooks/use-room-products'

/** Segment bar for STATUS products: how many of the 4 segments are filled, and their colour. */
export const STATUS_STYLE: Record<
  ProductStatus,
  { fill: string; segments: number }
> = {
  FULL: { fill: 'bg-emerald-500', segments: 4 },
  HALF: { fill: 'bg-sky-500', segments: 2 },
  QUARTER: { fill: 'bg-amber-500', segments: 1 },
  EMPTY: { fill: 'bg-red-500', segments: 0 },
}

/** QUANTITY products have no status (null), show them as an empty bar. */
export const statusStyle = (status: ProductStatus | null) =>
  STATUS_STYLE[status ?? 'EMPTY']

/** Badge colours for the stock level ("Yra" / "Mažai likę" / "Nėra"). */
export const LEVEL_BADGE: Record<StockLevel, string> = {
  IN_STOCK: 'bg-emerald-50 text-emerald-700',
  LOW: 'bg-amber-50 text-amber-700',
  OUT: 'bg-red-50 text-red-700',
}
