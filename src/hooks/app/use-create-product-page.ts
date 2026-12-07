import type {
  CreateProductInput,
  ProductStatus,
  ProductType,
} from '../use-products'
import { useState } from 'react'
import { validateImage } from '../use-upload-image'
import type { ImageValidationError } from '../use-upload-image'

export function useCreateProductPage() {
  const [name, setName] = useState('')
  const [type, setType] = useState<ProductType>('QUANTITY')
  const [addToRoom, setAddToRoom] = useState(false)
  const [quantity, setQuantity] = useState('1')
  const [status, setStatus] = useState<ProductStatus>('FULL')
  const [image, setImageState] = useState<File | null>(null)
  const [imageError, setImageError] = useState<ImageValidationError | null>(
    null,
  )

  const quantityValid =
    Number(quantity) >= 1 && Number.isInteger(Number(quantity))

  const isValid =
    name.trim() !== '' && (!addToRoom || type === 'STATUS' || quantityValid)

  function toRequest(): CreateProductInput {
    return {
      name: name.trim(),
      type,
      amount: addToRoom && type === 'QUANTITY' ? Number(quantity) : null,
      status: addToRoom && type === 'STATUS' ? status : null,
      image,
    }
  }

  function reset() {
    setName('')
    setType('QUANTITY')
    setAddToRoom(false)
    setQuantity('1')
    setStatus('FULL')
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
    type,
    setType,
    addToRoom,
    setAddToRoom,
    quantity,
    setQuantity,
    status,
    setStatus,
    image,
    setImage,
    isValid,
    imageError,
    toRequest,
    reset,
  }
}
