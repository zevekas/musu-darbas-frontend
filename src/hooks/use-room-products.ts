import { useApi } from '@/api/api-provider.tsx'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import type { ProductStatus, ProductType } from './use-products'
import { ROOM_ACTIVITY_KEY } from './use-room-activity'

export const ROOM_PRODUCTS_KEY = 'room_products' as const
export const MAX_QUANTITY = 2_147_483_647

export type StockLevel = 'IN_STOCK' | 'LOW' | 'OUT'
export const LOW_STOCK_THRESHOLD = 2 // countable: this many or fewer counts as "low"

export type RoomProduct = {
  id: string
  productId: string
  name: string
  type: ProductType
  imageUrl: string | null
  amount: number | null // QUANTITY product only
  status: ProductStatus | null
  updatedAt: string
}

export type UpdateRoomAmountRequest = {
  roomProductId: string
  amount: number
  reason?: string
}

export type UpdateRoomStatusRequest = {
  roomProductId: string
  status: ProductStatus
  reason?: string
}

export function useRoomProducts() {
  const api = useApi()
  return useQuery({
    queryKey: [ROOM_PRODUCTS_KEY],
    queryFn: () => api.get('/app/room/products').json<RoomProduct[]>(),
  })
}

export function useUpdateRoomAmount() {
  const api = useApi()
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ roomProductId, ...body }: UpdateRoomAmountRequest) =>
      api
        .patch(`/app/room/products/${roomProductId}/amount`, { json: body })
        .json<RoomProduct>(),

    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: [ROOM_PRODUCTS_KEY] })
      void queryClient.invalidateQueries({ queryKey: [ROOM_ACTIVITY_KEY] })
    },
  })
}

export function useUpdateRoomStatus() {
  const api = useApi()
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ roomProductId, ...body }: UpdateRoomStatusRequest) =>
      api
        .patch(`/app/room/products/${roomProductId}/status`, { json: body })
        .json<RoomProduct>(),

    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: [ROOM_PRODUCTS_KEY] })
      void queryClient.invalidateQueries({ queryKey: [ROOM_ACTIVITY_KEY] })
    },
  })
}

export function getStockLevel(product: RoomProduct): StockLevel {
  if (product.type === 'QUANTITY') {
    const amount = product.amount ?? 0
    if (amount === 0) return 'OUT'
    return amount <= LOW_STOCK_THRESHOLD ? 'LOW' : 'IN_STOCK'
  }
  switch (product.status) {
    case 'EMPTY':
      return 'OUT'
    case 'QUARTER':
      return 'LOW'
    default:
      return 'IN_STOCK' // FULL, HALF: the bar shows the detail
  }
}
