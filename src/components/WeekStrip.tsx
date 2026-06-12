import { useRef } from 'react'
import type { Task } from '../types'
import {
  WEEKDAY_SHORT,
  addDays,
  formatWeekRange,
  parseISODate,
  todayISO,
  weekDates,
} from '../utils/date'
import { ChevronLeftIcon, ChevronRightIcon } from './icons'

interface Props {
  selectedDate: string
  onSelect: (iso: string) => void
  tasks: Task[]
}

/** Недельная лента: дни, навигация по неделям, свайп, кнопка «Сегодня» */
export function WeekStrip({ selectedDate, onSelect, tasks }: Props) {
  const days = weekDates(selectedDate)
  const today = todayISO()
  const touchX = useRef<number | null>(null)

  const dayMeta = (iso: string) => {
    const dayTasks = tasks.filter((t) => t.date === iso && t.status !== 'cancelled')
    const total = dayTasks.length
    const done = dayTasks.filter((t) => t.status === 'done').length
    return { total, allDone: total > 0 && done === total }
  }

  const onTouchStart = (e: React.TouchEvent) => {
    touchX.current = e.touches[0].clientX
  }
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current === null) return
    const dx = e.changedTouches[0].clientX - touchX.current
    touchX.current = null
    if (Math.abs(dx) > 56) onSelect(addDays(selectedDate, dx < 0 ? 7 : -7))
  }

  return (
    <div className="rounded-3xl bg-white p-3 shadow-card dark:bg-navy-900">
      <div className="mb-2 flex items-center justify-between px-1">
        <button
          type="button"
          onClick={() => onSelect(addDays(selectedDate, -7))}
          aria-label="Предыдущая неделя"
          className="flex size-8 items-center justify-center rounded-full text-navy-400 transition-colors hover:bg-navy-50 hover:text-navy-700 dark:hover:bg-navy-800"
        >
          <ChevronLeftIcon size={18} />
        </button>
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-navy-800 dark:text-slate-200">
            {formatWeekRange(selectedDate)}
          </span>
          {selectedDate !== today && (
            <button
              type="button"
              onClick={() => onSelect(today)}
              className="rounded-full bg-navy-900 px-2.5 py-1 text-[11px] font-semibold text-white transition-transform active:scale-95 dark:bg-navy-100 dark:text-navy-900"
            >
              Сегодня
            </button>
          )}
        </div>
        <button
          type="button"
          onClick={() => onSelect(addDays(selectedDate, 7))}
          aria-label="Следующая неделя"
          className="flex size-8 items-center justify-center rounded-full text-navy-400 transition-colors hover:bg-navy-50 hover:text-navy-700 dark:hover:bg-navy-800"
        >
          <ChevronRightIcon size={18} />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        {days.map((iso, i) => {
          const selected = iso === selectedDate
          const isToday = iso === today
          const { total, allDone } = dayMeta(iso)
          return (
            <button
              key={iso}
              type="button"
              onClick={() => onSelect(iso)}
              className={`flex flex-col items-center gap-0.5 rounded-2xl py-2 transition-all active:scale-95 ${
                selected
                  ? 'bg-navy-900 text-white shadow-card dark:bg-navy-100 dark:text-navy-900'
                  : 'text-navy-800 hover:bg-navy-50 dark:text-slate-300 dark:hover:bg-navy-800'
              }`}
            >
              <span
                className={`text-[10px] font-medium uppercase ${
                  selected ? 'opacity-70' : 'text-navy-400 dark:text-navy-300'
                }`}
              >
                {WEEKDAY_SHORT[i]}
              </span>
              <span
                className={`text-[15px] leading-5 font-semibold ${
                  isToday && !selected ? 'text-navy-500 dark:text-navy-300' : ''
                }`}
              >
                {parseISODate(iso).getDate()}
              </span>
              <span
                className={`size-1 rounded-full ${
                  total === 0
                    ? 'bg-transparent'
                    : allDone
                      ? 'bg-emerald-400'
                      : selected
                        ? 'bg-white/80 dark:bg-navy-900/70'
                        : 'bg-navy-300 dark:bg-navy-500'
                }`}
              />
              {isToday && !selected && <span className="-mt-0.5 h-0.5 w-4 rounded-full bg-navy-500" />}
            </button>
          )
        })}
      </div>
    </div>
  )
}
