export function formatCurrency(value: number, locale: string) {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'EUR',
  }).format(value)
}

export function formatSigned(value: number, locale: string) {
  return value > 0
    ? `+${formatCurrency(value, locale)}`
    : formatCurrency(value, locale)
}

/** "0,00" / "0.00" */
export function formatAmount(value: number, locale: string) {
  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)
}

/** "," / "." */
export function decimalSeparator(locale: string) {
  return (
    new Intl.NumberFormat(locale)
      .formatToParts(0.1)
      .find((part) => part.type === 'decimal')?.value ?? '.'
  )
}

const DATE_FORMAT = {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
} as const

/** "2026-12-16" / "12/16/2026" */
export function formatDate(date: Date, locale: string) {
  return date.toLocaleDateString(locale, DATE_FORMAT)
}

export function formatDateTime(date: Date, locale: string) {
  return date.toLocaleString(locale, {
    ...DATE_FORMAT,
    hour: '2-digit',
    minute: '2-digit',
  })
}

/** "prieš 25 min." / "25 minutes ago", "vakar" / "yesterday" … */
export function formatRelativeTime(iso: string, locale: string) {
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' })
  const seconds = Math.round((new Date(iso).getTime() - Date.now()) / 1000)
  const abs = Math.abs(seconds)
  if (abs < 60) return rtf.format(0, 'second')
  if (abs < 3600) return rtf.format(Math.round(seconds / 60), 'minute')
  if (abs < 86_400) return rtf.format(Math.round(seconds / 3600), 'hour')
  return rtf.format(Math.round(seconds / 86_400), 'day')
}
