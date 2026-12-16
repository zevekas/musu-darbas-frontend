import { useEffect, useState } from 'react'
import { MAX_QUANTITY } from '../use-room-products'
import type { CreatePurchaseRequest, PurchaseItem } from '../use-purchases'
import type { Product } from '../use-products'

export type ItemField = keyof PurchaseItem

export type PurchaseItemDraft = { id: number } & Record<ItemField, string>

const today = () => new Date().toLocaleDateString('sv-SE')

const emptyItem = (id: number): PurchaseItemDraft => ({
  id,
  productId: '',
  quantity: '',
  lineTotal: '',
})

const roundMoney = (value: number) => Math.round(value * 100) / 100

type PurchaseDraft = {
  items: PurchaseItemDraft[]
  selectedPaidBy: string
  purchaseDate: string
  note: string
}

/** Unfinished purchase, kept while the user leaves to create a product type */
let keptDraft: PurchaseDraft | null = null

export function useAddPurchasePage(
  defaultPaidBy = '',
  products: Product[] = [],
) {
  const [draft] = useState(keptDraft)
  const [items, setItems] = useState<PurchaseItemDraft[]>(
    draft?.items ?? [emptyItem(1)],
  )
  const [selectedPaidBy, setPaidBy] = useState(draft?.selectedPaidBy ?? '')
  const [purchaseDate, setPurchaseDate] = useState(draft?.purchaseDate ?? today)
  const maxPurchaseDate = today()
  const [note, setNote] = useState(draft?.note ?? '')

  // Restored above, use it only once
  useEffect(() => {
    keptDraft = null
  }, [])

  const paidBy = selectedPaidBy || defaultPaidBy

  function updateItem(id: number, field: ItemField, value: string) {
    // Switching to a STATUS product drops the quantity, it has none
    const clearsQuantity =
      field === 'productId' &&
      products.find((p) => p.id === value)?.type === 'STATUS'

    setItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id
          ? {
              ...item,
              [field]: value,
              ...(clearsQuantity && { quantity: '' }),
            }
          : item,
      ),
    )
  }

  function addItem() {
    setItems((prevItems) => [
      ...prevItems,
      emptyItem(Math.max(0, ...prevItems.map((item) => item.id)) + 1),
    ])
  }

  function removeItem(id: number) {
    setItems((prevItems) => prevItems.filter((item) => item.id !== id))
  }

  const totalAmount = roundMoney(
    items.reduce((total, item) => total + (Number(item.lineTotal) || 0), 0),
  )

  // STATUS products have no quantity: buying one just sets it to FULL
  const isStatusItem = (item: PurchaseItemDraft) =>
    products.find((p) => p.id === item.productId)?.type === 'STATUS'

  const isValid =
    items.length > 0 &&
    items.every(
      (item) =>
        item.productId !== '' &&
        (isStatusItem(item) ||
          (Number(item.quantity) >= 1 &&
            Number(item.quantity) <= MAX_QUANTITY &&
            Number.isInteger(Number(item.quantity)))) &&
        Number(item.lineTotal) >= 0.01,
    ) &&
    paidBy !== '' &&
    purchaseDate !== '' &&
    purchaseDate <= maxPurchaseDate

  function toRequest(): CreatePurchaseRequest {
    return {
      paidByUserId: paidBy,
      purchaseDate,
      note: note.trim() || undefined,
      items: items.map((item) => ({
        productId: item.productId,
        quantity: isStatusItem(item) ? null : Number(item.quantity),
        lineTotal: roundMoney(Number(item.lineTotal)),
      })),
    }
  }

  function keepDraft() {
    keptDraft = { items, selectedPaidBy, purchaseDate, note }
  }

  function reset() {
    setItems([emptyItem(1)])
    setPaidBy('')
    setPurchaseDate(today())
    setNote('')
  }

  return {
    items,
    paidBy,
    setPaidBy,
    purchaseDate,
    setPurchaseDate,
    maxPurchaseDate,
    note,
    setNote,
    updateItem,
    addItem,
    removeItem,
    totalAmount,
    isValid,
    toRequest,
    keepDraft,
    reset,
  }
}
