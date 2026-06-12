import { useState } from 'react'
import type { Task, TaskStatus } from '../types'
import { PRIORITY_LABELS, STATUS_LABELS, categoryById } from '../data/categories'
import { addDays, formatDayTitle, formatTimeRange, todayISO } from '../utils/date'
import { CategoryChip } from './CategoryChip'
import { ConfirmDialog } from './ConfirmDialog'
import { CalendarIcon, ClockIcon, CopyIcon, FlagIcon, PencilIcon, TrashIcon } from './icons'

interface Props {
  task: Task
  onEdit: () => void
  onStatus: (status: TaskStatus) => void
  onDuplicate: (date: string) => void
  onDelete: () => void
}

const STATUSES: TaskStatus[] = ['todo', 'in_progress', 'done', 'cancelled']

const STATUS_ACTIVE: Record<TaskStatus, string> = {
  todo: 'bg-navy-600 text-white',
  in_progress: 'bg-amber-500 text-white',
  done: 'bg-emerald-500 text-white',
  cancelled: 'bg-slate-500 text-white',
}

/** Подробная карточка задачи: статус, действия, удаление с подтверждением */
export function TaskDetails({ task, onEdit, onStatus, onDuplicate, onDelete }: Props) {
  const [confirmDelete, setConfirmDelete] = useState(false)
  const category = categoryById(task.categoryId)
  const tomorrow = addDays(todayISO(), 1)

  return (
    <div className="space-y-4">
      <div>
        <h3
          className={`text-xl font-bold text-navy-900 dark:text-white ${
            task.status === 'done' || task.status === 'cancelled' ? 'line-through opacity-60' : ''
          }`}
        >
          {task.title}
        </h3>
        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          <CategoryChip category={category} />
          <span className="inline-flex items-center gap-1 rounded-full bg-navy-50 px-3 py-1.5 text-sm font-medium text-navy-700 dark:bg-navy-800 dark:text-slate-300">
            <FlagIcon size={13} className={task.priority === 'high' ? 'text-amber-500' : 'opacity-50'} />
            {PRIORITY_LABELS[task.priority]}
          </span>
        </div>
      </div>

      <div className="space-y-2 rounded-2xl bg-navy-50 p-3.5 text-sm dark:bg-navy-800/60">
        <p className="flex items-center gap-2 text-navy-800 dark:text-slate-200">
          <CalendarIcon size={15} className="shrink-0 text-navy-400" />
          {formatDayTitle(task.date)}
        </p>
        <p className="flex items-center gap-2 text-navy-800 dark:text-slate-200">
          <ClockIcon size={15} className="shrink-0 text-navy-400" />
          {task.startTime ? formatTimeRange(task.startTime, task.endTime) : 'Без точного времени'}
        </p>
        {task.note && (
          <p className="border-t border-navy-200/60 pt-2 whitespace-pre-wrap text-slate-600 dark:border-navy-700 dark:text-slate-300">
            {task.note}
          </p>
        )}
      </div>

      <div>
        <span className="mb-1.5 block text-[13px] font-medium text-slate-500 dark:text-slate-400">
          Статус
        </span>
        <div className="grid grid-cols-2 gap-1.5">
          {STATUSES.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => onStatus(s)}
              className={`rounded-xl py-2.5 text-[13px] font-medium transition-all active:scale-95 ${
                task.status === s
                  ? STATUS_ACTIVE[s]
                  : 'bg-navy-50 text-slate-500 hover:text-navy-800 dark:bg-navy-800 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              {STATUS_LABELS[s]}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={onEdit}
          className="flex items-center justify-center gap-2 rounded-xl bg-navy-900 py-3 text-sm font-semibold text-white transition-transform active:scale-[0.98] dark:bg-navy-100 dark:text-navy-900"
        >
          <PencilIcon size={16} /> Изменить
        </button>
        <button
          type="button"
          onClick={() => onDuplicate(task.date === tomorrow ? addDays(tomorrow, 1) : tomorrow)}
          className="flex items-center justify-center gap-2 rounded-xl bg-navy-50 py-3 text-sm font-semibold text-navy-800 transition-transform active:scale-[0.98] dark:bg-navy-800 dark:text-slate-200"
        >
          <CopyIcon size={16} /> На завтра
        </button>
      </div>

      <button
        type="button"
        onClick={() => setConfirmDelete(true)}
        className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 py-3 text-sm font-semibold text-red-500 transition-colors hover:bg-red-50 dark:border-red-500/30 dark:hover:bg-red-500/10"
      >
        <TrashIcon size={16} /> Удалить задачу
      </button>

      {confirmDelete && (
        <ConfirmDialog
          title="Удалить задачу?"
          message={`«${task.title}» будет удалена безвозвратно.`}
          confirmLabel="Удалить"
          onConfirm={onDelete}
          onCancel={() => setConfirmDelete(false)}
        />
      )}
    </div>
  )
}
