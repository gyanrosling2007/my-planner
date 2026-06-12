export type Priority = 'low' | 'medium' | 'high'

export type TaskStatus = 'todo' | 'in_progress' | 'done' | 'cancelled'

export type CategoryId =
  | 'work'
  | 'study'
  | 'meetings'
  | 'church'
  | 'sport'
  | 'personal'
  | 'rest'
  | 'other'

export interface Category {
  id: CategoryId
  label: string
  color: string
  icon: string
}

export interface Task {
  id: string
  title: string
  /** Дата в формате YYYY-MM-DD (локальная) */
  date: string
  /** Время начала HH:MM. Если не задано — задача без времени */
  startTime?: string
  /** Время окончания HH:MM, необязательно */
  endTime?: string
  note?: string
  categoryId: CategoryId
  status: TaskStatus
  priority: Priority
  createdAt: number
  completedAt?: number
}

/** Поля, которые заполняются в форме создания/редактирования */
export type TaskDraft = Omit<Task, 'id' | 'createdAt' | 'completedAt' | 'status'> & {
  status?: TaskStatus
}

/** Визуальное состояние задачи относительно текущего времени */
export type TimeState =
  | 'done'
  | 'cancelled'
  | 'now'
  | 'next'
  | 'overdue'
  | 'upcoming'
  | 'plain'

export type StatusFilter = 'all' | 'active' | 'done' | 'overdue'
