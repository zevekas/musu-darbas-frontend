import { useState } from 'react'
import { MAX_QUANTITY, getStockLevel } from '#/hooks/use-room-products'
import type {
  RoomProduct,
  StockLevel,
  UpdateRoomAmountRequest,
  UpdateRoomStatusRequest,
} from '#/hooks/use-room-products'
import type { ProductStatus } from '#/hooks/use-products'

export type UpdateMode = 'absolute' | 'delta'

export function useUpdateStockPage(products: RoomProduct[] = []) {
  const [productId, setProductId] = useState('')
  const [mode, setMode] = useState<UpdateMode>('absolute')
  const [quantity, setQuantity] = useState('')
  const [status, setStatus] = useState<ProductStatus>('FULL')
  const [reason, setReason] = useState('')

  const selectedProduct = products.find((product) => product.id === productId)

  const isQuantityProduct = selectedProduct?.type === 'QUANTITY'
  const isStatusProduct = selectedProduct?.type === 'STATUS'

  const currentAmount = selectedProduct?.amount ?? 0
  const currentStatus = selectedProduct?.status

  const enteredAmount = Number(quantity)

  const newAmount =
    mode === 'absolute' ? enteredAmount : currentAmount + enteredAmount

  const isQuantityValid =
    quantity.trim() !== '' &&
    Number.isInteger(enteredAmount) &&
    newAmount >= 0 &&
    newAmount <= MAX_QUANTITY

  const isValid =
    !!selectedProduct &&
    (isStatusProduct || (isQuantityProduct && isQuantityValid))

  const hasChanges = isQuantityProduct
    ? newAmount !== currentAmount
    : isStatusProduct && status !== currentStatus

  // Stock level a QUANTITY product will have after saving
  const newLevel: StockLevel | undefined =
    isValid && isQuantityProduct
      ? getStockLevel({ ...selectedProduct, amount: newAmount })
      : undefined

  function selectProduct(id: string) {
    const product = products.find((p) => p.id === id)

    setProductId(id)
    setMode('absolute')
    setQuantity(String(product?.amount ?? 0))
    setStatus(product?.status ?? 'FULL')
    setReason('')
  }

  function changeMode(value: UpdateMode) {
    setMode(value)
    setQuantity(value === 'absolute' ? String(currentAmount) : '0')
  }

  function adjustQuantity(change: number) {
    const nextQuantity = Number(quantity) + change

    const nextAmount =
      mode === 'absolute' ? nextQuantity : currentAmount + nextQuantity

    if (
      Number.isInteger(nextQuantity) &&
      nextAmount >= 0 &&
      nextAmount <= MAX_QUANTITY
    ) {
      setQuantity(String(nextQuantity))
    }
  }

  function toAmountRequest(): UpdateRoomAmountRequest {
    return {
      roomProductId: productId,
      amount: newAmount,
      reason: reason.trim() || undefined,
    }
  }

  function toStatusRequest(): UpdateRoomStatusRequest {
    return {
      roomProductId: productId,
      status,
      reason: reason.trim() || undefined,
    }
  }

  function reset() {
    setProductId('')
    setMode('absolute')
    setQuantity('')
    setStatus('FULL')
    setReason('')
  }

  return {
    productId,
    selectedProduct,
    selectProduct,
    isQuantityProduct,
    isStatusProduct,
    mode,
    changeMode,
    quantity,
    setQuantity,
    adjustQuantity,
    status,
    setStatus,
    reason,
    setReason,
    currentAmount,
    currentStatus,
    newAmount,
    newLevel,
    isQuantityValid,
    isValid,
    hasChanges,
    toAmountRequest,
    toStatusRequest,
    reset,
  }
}
