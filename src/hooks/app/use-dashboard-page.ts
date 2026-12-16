import { useMemo, useState } from 'react'
import { getStockLevel } from '../use-room-products'
import type { RoomProduct, StockLevel } from '../use-room-products'

export const TOP_PRODUCTS_COUNT = 6

// Most urgent first, so the "top" items are the ones that need attention
const URGENCY: Record<StockLevel, number> = {
  OUT: 0,
  LOW: 1,
  IN_STOCK: 2,
}

/** Lowercase without diacritics, so "indu" also finds "Indų" */
const searchable = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()

export function useDashboardPage(products: RoomProduct[] = []) {
  const [query, setQuery] = useState('')
  const [showAll, setShowAll] = useState(false)

  const sortedProducts = useMemo(
    () =>
      [...products].sort(
        (a, b) =>
          URGENCY[getStockLevel(a)] - URGENCY[getStockLevel(b)] ||
          a.name.localeCompare(b.name),
      ),
    [products],
  )

  const runningOutCount = sortedProducts.filter(
    (product) => getStockLevel(product) !== 'IN_STOCK',
  ).length

  const searching = query.trim() !== ''

  const visibleProducts = useMemo(() => {
    // Search covers ALL products, not only the top ones
    if (searching) {
      const search = searchable(query.trim())
      return sortedProducts.filter((product) =>
        searchable(product.name).includes(search),
      )
    }

    return showAll
      ? sortedProducts
      : sortedProducts.slice(0, TOP_PRODUCTS_COUNT)
  }, [sortedProducts, query, searching, showAll])

  const canToggleShowAll =
    !searching && sortedProducts.length > TOP_PRODUCTS_COUNT

  function toggleShowAll() {
    setShowAll((prev) => !prev)
  }

  return {
    query,
    setQuery,
    searching,
    showAll,
    toggleShowAll,
    canToggleShowAll,
    totalCount: sortedProducts.length,
    runningOutCount,
    visibleProducts,
  }
}
