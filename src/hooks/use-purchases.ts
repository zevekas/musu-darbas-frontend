import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { mockMonthExpense, mockRoomProducts } from './mock-data-TEMP'

export const ROOM_EXPENSES_KEY = 'room_expenses' as const

export type PurchaseItem = {
  productId: string
  /**
   * QUANTITY product: how many were bought (added to the room's amount).
   * STATUS product: null, buying it sets the room's status to FULL.
   */
  quantity: number | null
  lineTotal: number // total for the whole line
}

export type CreatePurchaseRequest = {
  paidByUserId: string
  purchaseDate: string
  note?: string
  items: PurchaseItem[]
}

export type CreatePurchaseResponse = {
  id: string
  total: number
}

/** The room's expenses for the current month. */
export type RoomExpenses = {
  month: number // 1-12
  total: number
  memberCount: number
  perPerson: number
}

// TODO: add backend integration
export function useRoomExpenses() {
  return useQuery({
    queryKey: [ROOM_EXPENSES_KEY],
    queryFn: async (): Promise<RoomExpenses> => {
      // TODO backend: return api.get('/app/room/expenses/current-month').json<RoomExpenses>()
      return mockMonthExpense
    },
  })
}

export function useCreatePurchase() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (request: CreatePurchaseRequest) => {
      // TODO backend: return api.post('/app/purchases', { json: request })
      // Mock of what the backend should do to the room's stock:
      for (const item of request.items) {
        const index = mockRoomProducts.findIndex(
          (p) => p.productId === item.productId,
        )
        if (index === -1) continue
        const product = mockRoomProducts[index]

        mockRoomProducts[index] =
          product.type === 'STATUS'
            ? {
                ...product,
                status: 'FULL',
                updatedAt: new Date().toISOString(),
              }
            : {
                ...product,
                amount: (product.amount ?? 0) + (item.quantity ?? 0),
                updatedAt: new Date().toISOString(),
              }
      }
    },

    onSuccess: () => {
      void queryClient.invalidateQueries() // refetch everything as modifies almost everything
    },
  })
}
