import { useApi } from '@/api/api-provider.tsx'
import { useQuery } from '@tanstack/react-query'
import type { ProductStatus } from './use-products'

export const ROOM_ACTIVITY_KEY = 'room_activity' as const

export type ActivityItem =
  | {
      id: string
      kind: 'STOCK_UPDATE'
      username: string
      productName: string
      from: number | ProductStatus
      to: number | ProductStatus
      createdAt: string
    }
  | {
      id: string
      kind: 'PURCHASE'
      username: string
      description: string
      total: number
      perPerson: number
      createdAt: string
    }

type UseRoomActivityOptions = {
  limit?: number
}

export function useRoomActivity({ limit }: UseRoomActivityOptions = {}) {
  const api = useApi()
  return useQuery({
    queryKey: [ROOM_ACTIVITY_KEY, { limit }],
    queryFn: () =>
      api
        .get('/app/room/activity', {
          searchParams: limit ? { limit } : {},
        })
        .json<ActivityItem[]>(),
  })
}
