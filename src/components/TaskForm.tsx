import { useState } from 'react'
import type { CategoryId, Priority, Task, TaskDraft } from '../types'
import { CATEGORIES, PRIORITY_LABELS, QUICK_TEMPLATES } from '../data/categories'
import { CategoryChip } from './CategoryChip'

interface Props {
  /** Задача для редактирования; если нет — режим создания */
  initial?: Task
  defaultDate: string
  onSubmit: (draft: TaskDraft) => void
}

const PRIORITIES: Priority[] = ['low', 'medium', 'high']

const PRIORITY_ACTIVE: Record<Priority, string> = {
  low: 'bg-slate-500 text-white',
  medium: 'bg-navy-600 text-white',
  high: 'bg-amber-500 text-white',
}

const inputCls =
  'w-full rounded-xl border border-navy-200 bg-navy-50/50 px-3.5 py-2.5 text-[15px] text-navy-900 outline-none transition-colors placeholder:text-slate-400 focus:border-navy-500 focus:bg-white dark:border-navy-700 dark:bg-navy-800/60 dark:text-white dark:focus:border-navy-400 dark:focus:bg-navy-800'

const labelCls = 'mb-1.5 block text-[13px] font-medium text-slate-500 dark:text-slate-400'

/** Форма создания/редактирования задачи */
export function TaskForm({ initial, defaultDate, onSubmit }: Props) {
  const [title, setTitle] = useState(initial?.title ?? '')
  const [date, setDate] = useState(initial?.date ?? defaultDate)
  const [startTime, setStartTime] = useState(initial?.startTime ?? '')
  const [endTime, setEndTime] = useState(initial?.endTime ?? '')
  const [categoryId, setCategoryId] = useState<CategoryId>(initial?.categoryId ?? 'personal')
  const [priority, setPriority] = useState<Priority>(initial?.priority ?? 'medium')
  const [note, setNote] = useState(initial?.note ?? '')
  const [error, setError] = useState('')

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = title.trim()
    if (!trimmed) {
      setError('Введите название задачи')
      return
    }
    if (startTime && endTime && endTime <= startTime) {
      setError('Время окончания должно быть позже начала')
      return
    }
    if (endTime && !startTime) {
      setError('Укажите время начала')
      return
    }
    onSubmit({
      title: trimmed,
      date,
      startTime: startTime || undefined,
      endTime: endTime || undefined,
      note: note.trim() || undefined,
      categoryId,
      priority,
    })
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      {!initial && !title && (
        <div className="no-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1">
          {QUICK_TEMPLATES.map((t) => (
            <button
              key={t.title}
              type="button"
              onClick={() => {
                setTitle(t.title)
                setCategoryId(t.categoryId)
              }}
              className="shrink-0 rounded-full border border-navy-200 px-3 py-1.5 text-[13px] font-medium text-navy-600 transition-colors hover:bg-navy-50 dark:border-navy-700 dark:text-slate-300 dark:hover:bg-navy-800"
            >
              {t.title}
            </button>
          ))}
        </div>
      )}

      <div>
        <label className={labelCls} htmlFor="task-title">
          Название
        </label>
        <input
          id="task-title"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value)
            setError('')
          }}
          placeholder="Что нужно сделать?"
          autoComplete="off"
          className={inputCls}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="col-span-2">
          <label className={labelCls} htmlFor="task-date">
            Дата
          </label>
          <input
            id="task-date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls} htmlFor="task-start">
            Начало
          </label>
          <input
            id="task-start"
            type="time"
            value={startTime}
            onChange={(e) => {
              setStartTime(e.target.value)
              setError('')
            }}
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls} htmlFor="task-end">
            Конец <span className="font-normal opacity-60">(не обяз.)</span>
          </label>
          <input
            id="task-end"
            type="time"
            value={endTime}
            onChange={(e) => {
              setEndTime(e.target.value)
              setError('')
            }}
            className={inputCls}
          />
        </div>
      </div>

      <div>
        <span className={labelCls}>Категория</span>
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((c) => (
            <CategoryChip
              key={c.id}
              category={c}
              active={categoryId === c.id}
              onClick={() => setCategoryId(c.id)}
            />
          ))}
        </div>
      </div>

      <div>
        <span className={labelCls}>Приоритет</span>
        <div className="grid grid-cols-3 gap-1 rounded-xl bg-navy-50 p-1 dark:bg-navy-800">
          {PRIORITIES.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPriority(p)}
              className={`rounded-lg py-2 text-[13px] font-medium transition-all ${
                priority === p
                  ? PRIORITY_ACTIVE[p]
                  : 'text-slate-500 hover:text-navy-700 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              {PRIORITY_LABELS[p]}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className={labelCls} htmlFor="task-note">
          Заметка
        </label>
        <textarea
          id="task-note"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Детали, ссылки, мысли…"
          rows={2}
          className={`${inputCls} resize-none`}
        />
      </div>

      {error && <p className="text-[13px] font-medium text-red-500">{error}</p>}

      <button
        type="submit"
        className="w-full rounded-xl bg-gradient-to-br from-navy-700 to-navy-900 py-3 text-[15px] font-semibold text-white shadow-card transition-transform active:scale-[0.98] dark:from-navy-200 dark:to-navy-50 dark:text-navy-900"
      >
        {initial ? 'Сохранить' : 'Добавить задачу'}
      </button>
    </form>
  )
}
