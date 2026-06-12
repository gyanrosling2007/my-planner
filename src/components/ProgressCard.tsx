import type { DayProgress } from '../utils/task'
import { FlagIcon, ClockIcon, SparkleIcon } from './icons'

interface Props {
  progress: DayProgress
}

/** Кольцо прогресса дня + ключевые цифры */
export function ProgressCard({ progress }: Props) {
  const { total, done, percent, highLeft, eventsAhead } = progress
  const R = 30
  const C = 2 * Math.PI * R

  return (
    <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700 p-5 text-white shadow-card">
      <div className="flex items-center gap-5">
        <div className="relative size-[84px] shrink-0">
          <svg viewBox="0 0 76 76" className="size-full -rotate-90">
            <circle cx="38" cy="38" r={R} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="7" />
            <circle
              cx="38"
              cy="38"
              r={R}
              fill="none"
              stroke="#7dd3fc"
              strokeWidth="7"
              strokeLinecap="round"
              strokeDasharray={C}
              strokeDashoffset={C - (C * percent) / 100}
              className="transition-[stroke-dashoffset] duration-500"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-lg leading-none font-bold">{percent}%</span>
            <span className="mt-0.5 text-[10px] text-white/60">дня</span>
          </div>
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-[15px] font-semibold">
            {total === 0
              ? 'План пока пуст'
              : done === total
                ? 'Всё выполнено — отлично!'
                : `Выполнено ${done} из ${total}`}
          </p>
          <div className="mt-2.5 space-y-1.5 text-[13px] text-white/75">
            <p className="flex items-center gap-2">
              <FlagIcon size={14} className="shrink-0 text-amber-300" />
              {highLeft === 0 ? 'Важных задач не осталось' : `Важных осталось: ${highLeft}`}
            </p>
            <p className="flex items-center gap-2">
              <ClockIcon size={14} className="shrink-0 text-sky-300" />
              {eventsAhead === 0 ? 'Событий впереди нет' : `Событий впереди: ${eventsAhead}`}
            </p>
          </div>
        </div>
      </div>

      {total > 0 && done === total && (
        <p className="mt-3 flex items-center gap-1.5 rounded-xl bg-white/10 px-3 py-2 text-[13px]">
          <SparkleIcon size={14} className="text-amber-300" /> День закрыт. Можно отдыхать.
        </p>
      )}
    </section>
  )
}
