import { useTranslation } from 'react-i18next'
import { Calendar } from 'lucide-react'
import { formatDate } from '#/lib/format'

type DateInputProps = {
  id: string
  /** YYYY-MM-DD */
  value: string
  max?: string
  onChange: (value: string) => void
}

/**
 * A native date input always shows the date in the browser's language, so it is
 * kept invisible on top of the date formatted in the app's language. Typing
 * into it would not be visible, so the keyboard opens the picker instead.
 */
export function DateInput({ id, value, max, onChange }: DateInputProps) {
  const { i18n } = useTranslation()

  return (
    <div className="relative flex h-8 w-full items-center justify-between border border-input px-2.5 text-xs focus-within:border-ring focus-within:ring-1 focus-within:ring-ring/50">
      <span aria-hidden>
        {value && formatDate(new Date(`${value}T00:00`), i18n.language)}
      </span>
      <Calendar className="size-3.5 text-muted-foreground" aria-hidden />

      <input
        id={id}
        type="date"
        max={max}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onClick={(e) => e.currentTarget.showPicker()}
        onKeyDown={(e) => {
          if (e.key === 'Tab' || e.metaKey || e.ctrlKey || e.altKey) return
          e.preventDefault()
          if (['Enter', ' ', 'ArrowDown'].includes(e.key)) {
            e.currentTarget.showPicker()
          }
        }}
        className="absolute inset-0 size-full cursor-pointer opacity-0"
      />
    </div>
  )
}
