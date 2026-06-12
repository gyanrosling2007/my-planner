import type { StatusFilter, Task, TimeState } from '../types'
import { minutesOf, nowMinutes, todayISO } from './date'

/** Сколько минут задача "идёт", если указано только время начала */
const OPEN_TASK_WINDOW = 30

/**
 * Состояние задачи относительно текущего времени.
 * 'next' проставляется отдельно на уровне списка (markNext).
 */
export const timeState = (task: Task, now: Date): TimeState => {
  if (task.status === 'done') return 'done'
  if (task.status === 'cancelled') return 'cancelled'

  const today = todayISO()
  if (task.date > today) return 'upcoming'
  if (task.date < today) return 'overdue'

  if (!task.startTime) return 'plain'

  const cur = nowMinutes(now)
  const start = minutesOf(task.startTime)
  const end = task.endTime ? minutesOf(task.endTime) : start + OPEN_TASK_WINDOW

  if (cur >= start && cur < end) return 'now'
  if (cur >= end) return 'overdue'
  return 'upcoming'
}

export const isOverdue = (task: Task, now: Date): boolean => timeState(task, now) === 'overdue'

/** Помечает первую предстоящую задачу дня как 'next' */
export const markNext = (states: Map<string, TimeState>, ordered: Task[]): void => {
  const next = ordered.find((t) => states.get(t.id) === 'upcoming' && t.startTime)
  if (next) states.set(next.id, 'next')
}

export const sortByTime = (tasks: Task[]): Task[] =>
  [...tasks].sort((a, b) => {
    const am = a.startTime ? minutesOf(a.startTime) : Infinity
    const bm = b.startTime ? minutesOf(b.startTime) : Infinity
    return am - bm || a.createdAt - b.createdAt
  })

const priorityRank = { high: 0, medium: 1, low: 2 } as const

export const sortUntimed = (tasks: Task[]): Task[] =>
  [...tasks].sort(
    (a, b) => priorityRank[a.priority] - priorityRank[b.priority] || a.createdAt - b.createdAt,
  )

export const matchesSearch = (task: Task, query: string): boolean => {
  const q = query.trim().toLowerCase()
  if (!q) return true
  return (
    task.title.toLowerCase().includes(q) || (task.note ?? '').toLowerCase().includes(q)
  )
}

export const matchesStatusFilter = (task: Task, filter: StatusFilter, now: Date): boolean => {
  switch (filter) {
    case 'all':
      return true
    case 'active':
      return task.status === 'todo' || task.status === 'in_progress'
    case 'done':
      return task.status === 'done'
    case 'overdue':
      return isOverdue(task, now)
  }
}

export interface DayProgress {
  total: number
  done: number
  percent: number
  highLeft: number
  eventsAhead: number
}

export const dayProgress = (dayTasks: Task[], now: Date): DayProgress => {
  const counted = dayTasks.filter((t) => t.status !== 'cancelled')
  const done = counted.filter((t) => t.status === 'done').length
  const total = counted.length
  const highLeft = counted.filter((t) => t.priority === 'high' && t.status !== 'done').length
  const cur = nowMinutes(now)
  const today = todayISO()
  const eventsAhead = counted.filter(
    (t) =>
      t.status !== 'done' &&
      t.startTime &&
      (t.date > today || (t.date === today && minutesOf(t.startTime) > cur)),
  ).length
  return {
    total,
    done,
    percent: total === 0 ? 0 : Math.round((done / total) * 100),
    highLeft,
    eventsAhead,
  }
}
