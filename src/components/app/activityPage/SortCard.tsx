import { useTranslation } from 'react-i18next'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

export type ActivitySort = 'NEWEST' | 'OLDEST' | 'USER' | 'TYPE'

export const ACTIVITY_SORTS: ActivitySort[] = [
  'NEWEST',
  'OLDEST',
  'USER',
  'TYPE',
]

type SortCardProps = {
  sort: ActivitySort
  onSortChange: (sort: ActivitySort) => void
}

export function SortCard({ sort, onSortChange }: SortCardProps) {
  const { t } = useTranslation()

  return (
    <Card className="bg-transparent py-0 ring-0 sm:bg-card sm:py-(--card-spacing) sm:ring-1">
      <CardHeader className="px-0 sm:px-(--card-spacing)">
        <CardTitle>{t('activity.sort.title')}</CardTitle>
      </CardHeader>

      <CardContent className="space-y-2 px-0 sm:px-(--card-spacing)">
        <Label htmlFor="activity-sort">{t('activity.sort.label')}</Label>
        <Select
          value={sort}
          onValueChange={(value) => onSortChange(value as ActivitySort)}
        >
          <SelectTrigger id="activity-sort" className="w-full">
            <SelectValue>{t(`activity.sort.options.${sort}`)}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            {ACTIVITY_SORTS.map((option) => (
              <SelectItem key={option} value={option}>
                {t(`activity.sort.options.${option}`)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </CardContent>
    </Card>
  )
}
