import { useApi } from '@/api/api-provider.tsx'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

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

export function useRoomExpenses() {
  const api = useApi()
  return useQuery({
    queryKey: [ROOM_EXPENSES_KEY],
    queryFn: () =>
      api.get('/app/room/expenses/current-month').json<RoomExpenses>(),
  })
}

export function useCreatePurchase() {
  const api = useApi()
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (request: CreatePurchaseRequest) =>
      api
        .post('/app/purchases', { json: request })
        .json<CreatePurchaseResponse>(),

    onSuccess: () => {
      void queryClient.invalidateQueries() // refetch everything as modifies almost everything
    },
  })
}
