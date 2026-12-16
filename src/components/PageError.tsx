import { useTranslation } from 'react-i18next'
import { Button } from '#/components/ui/button'

export function PageError({ onRetry }: { onRetry: () => void }) {
  const { t } = useTranslation()

  return (
    <div
      role="alert"
      className="flex min-h-screen flex-col items-center justify-center gap-4 p-4 text-center"
    >
      <p className="text-sm">{t('common.loadFailed')}</p>
      <Button variant="outline" onClick={onRetry}>
        {t('common.retry')}
      </Button>
    </div>
  )
}
