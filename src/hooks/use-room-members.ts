import { useApi } from '@/api/api-provider.tsx'
import { useQuery } from '@tanstack/react-query'

export const ROOM_MEMBER_KEY = 'room_member' as const
export const ROOM_BALANCES_KEY = 'room_balances' as const

export type RoomMember = {
  userId: string
  username: string
  isCurrentUser: boolean
}

/** Room member with their share of the room's expenses. */
export type RoomMemberBalance = RoomMember & {
  balance: number
}

export function useRoomMembers() {
  const api = useApi()
  return useQuery({
    queryKey: [ROOM_MEMBER_KEY],
    queryFn: () => api.get('/app/room/members').json<RoomMember[]>(),
  })
}

export function useRoomBalances() {
  const api = useApi()
  return useQuery({
    queryKey: [ROOM_BALANCES_KEY],
    queryFn: () => api.get('/app/room/balances').json<RoomMemberBalance[]>(),
  })
}
