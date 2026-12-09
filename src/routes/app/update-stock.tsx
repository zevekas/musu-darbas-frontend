import { createFileRoute, Link } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { ArrowLeft, Check } from 'lucide-react'
import type { FormEvent } from 'react'
import { Button } from '@/components/ui/button'
import { UpdateQuantityCard } from '#/components/app/updateStock/UpdateQuantityCard'
import { ChangePreviewCard } from '#/components/app/updateStock/ChangePreviewCard'
import { useUpdateStockPage } from '#/hooks/app/use-update-stock-page'
import {
  useRoomProducts,
  useUpdateRoomAmount,
  useUpdateRoomStatus,
} from '#/hooks/use-room-products'

export const Route = createFileRoute('/app/update-stock')({
  component: UpdateStock,
})

function UpdateStock() {
  const { t } = useTranslation()
  const products = useRoomProducts()
  const form = useUpdateStockPage(products.data)

  const updateAmount = useUpdateRoomAmount()
  const updateStatus = useUpdateRoomStatus()

  const isPending = updateAmount.isPending || updateStatus.isPending
  const isError = updateAmount.isError || updateStatus.isError
  const isSuccess = updateAmount.isSuccess || updateStatus.isSuccess

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()

    if (!form.isValid || !form.hasChanges || isPending) return

    updateAmount.reset()
    updateStatus.reset()

    if (form.isQuantityProduct) {
      updateAmount.mutate(form.toAmountRequest(), {
        onSuccess: form.reset,
      })
    } else if (form.isStatusProduct) {
      updateStatus.mutate(form.toStatusRequest(), {
        onSuccess: form.reset,
      })
    }
  }

  function handleCancel() {
    form.reset()
    updateAmount.reset()
    updateStatus.reset()
  }

  function handleSelectProduct(id: string) {
    form.selectProduct(id)
    updateAmount.reset()
    updateStatus.reset()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Link
          to="/app"
          className="inline-flex items-center gap-2 text-[13px] leading-none font-medium text-muted-foreground hover:text-foreground uppercase"
        >
          <ArrowLeft className="size-3.5 shrink-0" />
          <span>{t('updateStock.back')}</span>
        </Link>

        <h1 className="text-2xl font-medium">{t('nav.updateStock')}</h1>
      </div>

      <div className="grid items-start gap-6 xl:grid-cols-[3fr_2fr] xl:grid-rows-[auto_1fr]">
        <fieldset
          disabled={isPending}
          className="min-w-0 xl:col-start-1 xl:row-start-1"
        >
          <UpdateQuantityCard
            products={products.data ?? []}
            productsLoading={products.isPending}
            productsError={products.isError}
            form={form}
            onSelectProduct={handleSelectProduct}
          />
        </fieldset>

        <div className="min-w-0 xl:col-start-2 xl:row-start-1 xl:row-span-2">
          <ChangePreviewCard form={form} />
        </div>

        <div className="min-w-0 space-y-4 xl:col-start-1 xl:row-start-2">
          {isError && (
            <p className="text-sm text-destructive" role="alert">
              {t('updateStock.errors.saveFailed')}
            </p>
          )}

          {isSuccess && (
            <p className="text-sm text-emerald-700" role="status">
              {t('updateStock.saved')}
            </p>
          )}

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Button
              type="button"
              variant="outline"
              onClick={handleCancel}
              disabled={isPending}
            >
              {t('updateStock.button.cancel')}
            </Button>

            <Button
              type="submit"
              disabled={!form.isValid || !form.hasChanges || isPending}
            >
              <Check className="size-4" />

              {isPending
                ? t('updateStock.button.saving')
                : t('updateStock.button.save')}
            </Button>
          </div>
        </div>
      </div>
    </form>
  )
}
