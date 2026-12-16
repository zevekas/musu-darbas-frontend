import { Link } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { Button } from '#/components/ui/button'

export function NotFound() {
  const { t } = useTranslation()

  return (
    <div className="flex flex-col items-center gap-4 px-4 py-32 text-center">
      <p className="text-sm">{t('common.notFound')}</p>
      <Button variant="outline" asChild>
        <Link to="/">{t('common.goHome')}</Link>
      </Button>
    </div>
  )
}
