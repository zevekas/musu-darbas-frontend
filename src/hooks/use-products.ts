import { useApi } from '@/api/api-provider.tsx'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { ROOM_PRODUCTS_KEY } from './use-room-products'
import { uploadImage } from './use-upload-image'

export const PRODUCTS_KEY = 'products' as const

export type ProductType = 'QUANTITY' | 'STATUS'
export type ProductStatus = 'FULL' | 'HALF' | 'QUARTER' | 'EMPTY'

export const PRODUCT_STATUSES: ProductStatus[] = [
  'FULL',
  'HALF',
  'QUARTER',
  'EMPTY',
]

export type Product = {
  id: string
  name: string
  type: ProductType
}

export type CreateProductRequest = {
  name: string
  type: ProductType
  amount: number | null
  status: ProductStatus | null
  imageUrl: string | null
  price: number | null
}

export type CreateProductInput = Omit<CreateProductRequest, 'imageUrl'> & {
  image: File | null
}

export function useProducts() {
  const api = useApi()
  return useQuery({
    queryKey: [PRODUCTS_KEY],
    queryFn: () => api.get('/app/products').json<Product[]>(),
  })
}

export function useCreateProduct() {
  const api = useApi()
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (input: CreateProductInput): Promise<Product> => {
      const imageUrl = input.image ? await uploadImage(input.image) : null

      const request: CreateProductRequest = {
        name: input.name,
        type: input.type,
        amount: input.amount,
        status: input.status,
        imageUrl,
        price: input.price,
      }

      return api.post('/app/products', { json: request }).json<Product>()
    },

    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: [PRODUCTS_KEY] })
      void queryClient.invalidateQueries({ queryKey: [ROOM_PRODUCTS_KEY] })
    },
  })
}
