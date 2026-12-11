import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import type { ProductStatus, ProductType } from './use-products'
import { mockRoomProducts } from './mock-data-TEMP'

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

// TODO: add backend integration
export function useRoomProducts() {
  return useQuery({
    queryKey: [ROOM_PRODUCTS_KEY],
    queryFn: async (): Promise<RoomProduct[]> => {
      // TODO backend: return api.get('/app/room/products').json<RoomProduct[]>()
      return [...mockRoomProducts]
    },
  })
}

export function useUpdateRoomAmount() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (
      request: UpdateRoomAmountRequest,
    ): Promise<RoomProduct> => {
      const product = mockRoomProducts.find(
        (p) => p.id === request.roomProductId,
      )

      if (!product || product.type !== 'QUANTITY') {
        throw new Error('Invalid room product')
      }

      if (
        !Number.isInteger(request.amount) ||
        request.amount < 0 ||
        request.amount > MAX_QUANTITY
      ) {
        throw new Error('Invalid quantity')
      }

      const updatedProduct: RoomProduct = {
        ...product,
        amount: request.amount,
        updatedAt: new Date().toISOString(),
      }

      const index = mockRoomProducts.indexOf(product)
      mockRoomProducts[index] = updatedProduct

      return updatedProduct
    },

    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: [ROOM_PRODUCTS_KEY],
      })
    },
  })
}

export function useUpdateRoomStatus() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (
      request: UpdateRoomStatusRequest,
    ): Promise<RoomProduct> => {
      const product = mockRoomProducts.find(
        (p) => p.id === request.roomProductId,
      )

      if (!product || product.type !== 'STATUS') {
        throw new Error('Invalid room product')
      }

      const updatedProduct: RoomProduct = {
        ...product,
        status: request.status,
        updatedAt: new Date().toISOString(),
      }

      const index = mockRoomProducts.indexOf(product)
      mockRoomProducts[index] = updatedProduct

      return updatedProduct
    },

    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: [ROOM_PRODUCTS_KEY],
      })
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
