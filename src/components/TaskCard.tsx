import type { Task, TimeState } from '../types'
import { categoryById } from '../data/categories'
import { formatDuration, formatTimeRange } from '../utils/date'
import { TaskCheckbox } from './TaskCheckbox'
import { CategoryChip } from './CategoryChip'
import { FlagIcon, NoteIcon } from './icons'

interface Props {
  task: Task
  state: TimeState
  onToggleDone: (id: string) => void
  onOpen: (id: string) => void
  showTime?: boolean
}

const STATE_BADGES: Partial<Record<TimeState, { label: string; cls: string }>> = {
  now: { label: 'Сейчас', cls: 'bg-sky-100 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300' },
  next: {
    label: 'Следующее',
    cls: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300',
  },
  overdue: { label: 'Просрочено', cls: 'bg-red-100 text-red-600 dark:bg-red-500/15 dark:text-red-300' },
  done: {
    label: 'Выполнено',
    cls: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
  },
  cancelled: { label: 'Отменено', cls: 'bg-slate-100 text-slate-500 dark:bg-slate-500/15 dark:text-slate-400' },
}

/** Универсальная карточка задачи: в расписании и в списке без времени */
export function TaskCard({ task, state, onToggleDone, onOpen, showTime = true }: Props) {
  const category = categoryById(task.categoryId)
  const muted = state === 'done' || state === 'cancelled'
  const badge = STATE_BADGES[state]
  const hasRange = task.startTime && task.endTime

  return (
    <article
      onClick={() => onOpen(task.id)}
      className={`group relative cursor-pointer rounded-2xl bg-white p-3.5 pl-4 shadow-card transition-all hover:shadow-card-lg active:scale-[0.99] dark:bg-navy-900 ${
        muted ? 'opacity-60' : ''
      } ${state === 'now' ? 'ring-2 ring-sky-400/70' : ''} ${
        state === 'overdue' ? 'ring-1 ring-red-300/60 dark:ring-red-400/30' : ''
      }`}
    >
      <span
        className="absolute top-3 bottom-3 left-0 w-1 rounded-r-full"
        style={{ backgroundColor: category.color }}
      />
      <div className="flex items-start gap-3">
        <div className="pt-0.5">
          <TaskCheckbox
            checked={task.status === 'done'}
            color={category.color}
            onToggle={() => onToggleDone(task.id)}
          />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h3
              className={`min-w-0 text-[15px] leading-snug font-semibold text-navy-900 dark:text-white ${
                muted ? 'line-through decoration-slate-400' : ''
              }`}
            >
              {task.title}
            </h3>
            {task.priority === 'high' && !muted && (
              <FlagIcon size={14} className="mt-0.5 shrink-0 text-amber-500" />
            )}
          </div>

          {showTime && task.startTime && (
            <p className="mt-0.5 text-[13px] font-medium text-navy-500 tabular-nums dark:text-navy-300">
              {formatTimeRange(task.startTime, task.endTime)}
              {hasRange && (
                <span className="ml-1.5 text-slate-400 dark:text-slate-500">
                  · {formatDuration(task.startTime!, task.endTime!)}
                </span>
              )}
            </p>
          )}

          {task.note && (
            <p className="mt-1 flex items-start gap-1 text-[13px] text-slate-500 dark:text-slate-400">
              <NoteIcon size={13} className="mt-0.5 shrink-0 opacity-60" />
              <span className="line-clamp-2">{task.note}</span>
            </p>
          )}

          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            <CategoryChip category={category} compact />
            {badge && (
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${badge.cls}`}
              >
                {state === 'now' && (
                  <span className="relative flex size-1.5">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-sky-400 opacity-75" />
                    <span className="relative inline-flex size-1.5 rounded-full bg-sky-500" />
                  </span>
                )}
                {badge.label}
              </span>
            )}
            {task.status === 'in_progress' && !badge && (
              <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-700 dark:bg-amber-500/15 dark:text-amber-300">
                В процессе
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
