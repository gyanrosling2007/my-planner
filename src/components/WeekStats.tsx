import type { Task } from '../types'
import { WEEKDAY_SHORT, todayISO, weekDates } from '../utils/date'

interface Props {
  tasks: Task[]
  selectedDate: string
}

/** Мини-аналитика недели: сколько выполнено по дням */
export function WeekStats({ tasks, selectedDate }: Props) {
  const days = weekDates(selectedDate)
  const today = todayISO()

  const perDay = days.map((iso) => {
    const dayTasks = tasks.filter((t) => t.date === iso && t.status !== 'cancelled')
    const done = dayTasks.filter((t) => t.status === 'done').length
    return { iso, total: dayTasks.length, done }
  })

  const weekTotal = perDay.reduce((s, d) => s + d.total, 0)
  const weekDone = perDay.reduce((s, d) => s + d.done, 0)

  return (
    <section className="rounded-3xl bg-white p-4 shadow-card dark:bg-navy-900">
      <div className="flex items-baseline justify-between">
        <h2 className="text-[15px] font-semibold text-navy-900 dark:text-white">Эта неделя</h2>
        <span className="text-[13px] font-medium text-slate-500 dark:text-slate-400">
          {weekTotal === 0 ? 'нет задач' : `${weekDone} из ${weekTotal} выполнено`}
        </span>
      </div>
      <div className="mt-3 flex items-end justify-between gap-1.5">
        {perDay.map((d, i) => {
          const ratio = d.total === 0 ? 0 : d.done / d.total
          return (
            <div key={d.iso} className="flex flex-1 flex-col items-center gap-1">
              <div className="flex h-16 w-full items-end overflow-hidden rounded-lg bg-navy-50 dark:bg-navy-800">
                {d.total > 0 && (
                  <div
                    className={`w-full rounded-lg transition-all duration-500 ${
                      ratio === 1 ? 'bg-emerald-400' : 'bg-navy-400 dark:bg-navy-500'
                    }`}
                    style={{ height: `${Math.max(ratio * 100, 8)}%` }}
                  />
                )}
              </div>
              <span
                className={`text-[10px] font-medium ${
                  d.iso === today
                    ? 'text-navy-600 dark:text-navy-200'
                    : 'text-slate-400 dark:text-slate-500'
                }`}
              >
                {WEEKDAY_SHORT[i]}
              </span>
            </div>
          )
        })}
      </div>
    </section>
  )
}
