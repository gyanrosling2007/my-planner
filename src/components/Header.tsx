import { SunIcon, MoonIcon, SearchIcon } from './icons'
import { formatDayTitle, relativeDayLabel, todayISO } from '../utils/date'

interface Props {
  selectedDate: string
  theme: 'light' | 'dark'
  onToggleTheme: () => void
  searchOpen: boolean
  onToggleSearch: () => void
}

export function Header({ selectedDate, theme, onToggleTheme, searchOpen, onToggleSearch }: Props) {
  const isToday = selectedDate === todayISO()
  return (
    <header className="flex items-center justify-between gap-3">
      <div className="min-w-0">
        <p className="text-[13px] font-medium text-navy-400 dark:text-navy-300">
          {isToday ? 'Сегодня' : relativeDayLabel(selectedDate)}
        </p>
        <h1 className="truncate text-[22px] leading-tight font-bold tracking-tight text-navy-900 dark:text-white">
          {formatDayTitle(selectedDate)}
        </h1>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          onClick={onToggleSearch}
          aria-label="Поиск"
          className={`flex size-10 items-center justify-center rounded-full shadow-card transition-colors ${
            searchOpen
              ? 'bg-navy-900 text-white dark:bg-navy-100 dark:text-navy-900'
              : 'bg-white text-navy-700 hover:bg-navy-100 dark:bg-navy-900 dark:text-slate-300 dark:hover:bg-navy-800'
          }`}
        >
          <SearchIcon size={18} />
        </button>
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label="Переключить тему"
          className="flex size-10 items-center justify-center rounded-full bg-white text-navy-700 shadow-card transition-colors hover:bg-navy-100 dark:bg-navy-900 dark:text-slate-300 dark:hover:bg-navy-800"
        >
          {theme === 'light' ? <MoonIcon size={18} /> : <SunIcon size={18} />}
        </button>
      </div>
    </header>
  )
}
