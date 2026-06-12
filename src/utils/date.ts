const pad = (n: number) => String(n).padStart(2, '0')

/** Локальная дата в формате YYYY-MM-DD */
export const toISODate = (d: Date): string =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

export const todayISO = (): string => toISODate(new Date())

export const parseISODate = (iso: string): Date => {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export const addDays = (iso: string, days: number): string => {
  const d = parseISODate(iso)
  d.setDate(d.getDate() + days)
  return toISODate(d)
}

/** Понедельник недели, к которой относится дата */
export const startOfWeek = (iso: string): string => {
  const d = parseISODate(iso)
  const shift = (d.getDay() + 6) % 7
  d.setDate(d.getDate() - shift)
  return toISODate(d)
}

export const weekDates = (iso: string): string[] => {
  const monday = startOfWeek(iso)
  return Array.from({ length: 7 }, (_, i) => addDays(monday, i))
}

export const WEEKDAY_SHORT = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']

const dayTitleFmt = new Intl.DateTimeFormat('ru-RU', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
})

const shortDateFmt = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'long',
})

const rangeFmt = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'short' })

export const formatDayTitle = (iso: string): string => {
  const s = dayTitleFmt.format(parseISODate(iso))
  return s.charAt(0).toUpperCase() + s.slice(1)
}

export const formatShortDate = (iso: string): string => shortDateFmt.format(parseISODate(iso))

export const formatWeekRange = (iso: string): string => {
  const days = weekDates(iso)
  return `${rangeFmt.format(parseISODate(days[0]))} — ${rangeFmt.format(parseISODate(days[6]))}`
}

/** Относительная подпись дня: Сегодня / Завтра / Вчера / дата */
export const relativeDayLabel = (iso: string): string => {
  const today = todayISO()
  if (iso === today) return 'Сегодня'
  if (iso === addDays(today, 1)) return 'Завтра'
  if (iso === addDays(today, -1)) return 'Вчера'
  return formatShortDate(iso)
}

/** Минуты с начала дня из строки HH:MM */
export const minutesOf = (hhmm: string): number => {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

export const nowMinutes = (now: Date): number => now.getHours() * 60 + now.getMinutes()

export const formatTimeRange = (start?: string, end?: string): string => {
  if (!start) return ''
  return end ? `${start} – ${end}` : start
}

export const formatDuration = (start: string, end: string): string => {
  const mins = minutesOf(end) - minutesOf(start)
  if (mins <= 0) return ''
  const h = Math.floor(mins / 60)
  const m = mins % 60
  if (h === 0) return `${m} мин`
  if (m === 0) return `${h} ч`
  return `${h} ч ${m} мин`
}
