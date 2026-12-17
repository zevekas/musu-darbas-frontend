import type {
  CreateProductInput,
  Product,
  ProductStatus,
  ProductType,
} from '../use-products'
import { useState } from 'react'
import { MAX_QUANTITY } from '../use-room-products'
import { validateImage } from '../use-upload-image'
import type { ImageValidationError } from '../use-upload-image'

/** "pienas " and "Pienas" are the same product */
const comparableName = (name: string) =>
  name.trim().replace(/\s+/g, ' ').toLowerCase()

export function useCreateProductPage(products: Product[] = []) {
  const [name, setName] = useState('')
  const [type, setType] = useState<ProductType>('QUANTITY')
  const [addToRoom, setAddToRoom] = useState(false)
  const [quantity, setQuantity] = useState('1')
  const [status, setStatus] = useState<ProductStatus>('FULL')
  const [price, setPrice] = useState('')
  const [image, setImageState] = useState<File | null>(null)
  const [imageError, setImageError] = useState<ImageValidationError | null>(
    null,
  )

  const quantityValid =
    Number(quantity) >= 1 &&
    Number(quantity) <= MAX_QUANTITY &&
    Number.isInteger(Number(quantity))

  const priceValid = price === '' || Number(price) >= 0

  const isDuplicateName = products.some(
    (product) => comparableName(product.name) === comparableName(name),
  )

  const isValid =
    name.trim() !== '' &&
    !isDuplicateName &&
    (!addToRoom || ((type === 'STATUS' || quantityValid) && priceValid))

  function toRequest(): CreateProductInput {
    return {
      name: name.trim(),
      type,
      amount: addToRoom && type === 'QUANTITY' ? Number(quantity) : null,
      status: addToRoom && type === 'STATUS' ? status : null,
      price:
        addToRoom && price !== ''
          ? Math.round(Number(price) * 100) / 100
          : null,
      image,
    }
  }

  function reset() {
    setName('')
    setType('QUANTITY')
    setAddToRoom(false)
    setQuantity('1')
    setStatus('FULL')
    setPrice('')
    setImageState(null)
    setImageError(null)
  }

  function setImage(file: File | null) {
    if (!file) {
      setImageState(null)
      setImageError(null)
      return
    }
    const error = validateImage(file)
    setImageError(error)
    setImageState(error ? null : file) // don't keep an invalid file
  }

  return {
    name,
    setName,
    isDuplicateName,
    type,
    setType,
    addToRoom,
    setAddToRoom,
    quantity,
    setQuantity,
    status,
    setStatus,
    price,
    setPrice,
    image,
    setImage,
    isValid,
    imageError,
    toRequest,
    reset,
  }
}
