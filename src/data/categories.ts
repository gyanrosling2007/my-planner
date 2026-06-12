import type { Category, CategoryId, Priority, TaskStatus } from '../types'

export const CATEGORIES: Category[] = [
  { id: 'work', label: 'Работа', color: '#4263eb', icon: 'briefcase' },
  { id: 'study', label: 'Учёба', color: '#7048e8', icon: 'book' },
  { id: 'meetings', label: 'Встречи', color: '#1098ad', icon: 'users' },
  { id: 'church', label: 'Церковь', color: '#b08d4f', icon: 'church' },
  { id: 'sport', label: 'Спорт', color: '#2f9e44', icon: 'dumbbell' },
  { id: 'personal', label: 'Личное', color: '#e8590c', icon: 'user' },
  { id: 'rest', label: 'Отдых', color: '#12b886', icon: 'coffee' },
  { id: 'other', label: 'Другое', color: '#64748b', icon: 'dots' },
]

export const categoryById = (id: CategoryId): Category =>
  CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[CATEGORIES.length - 1]

export const PRIORITY_LABELS: Record<Priority, string> = {
  low: 'Низкий',
  medium: 'Средний',
  high: 'Высокий',
}

export const STATUS_LABELS: Record<TaskStatus, string> = {
  todo: 'Не начато',
  in_progress: 'В процессе',
  done: 'Сделано',
  cancelled: 'Отменено',
}

/** Шаблоны для быстрого добавления */
export const QUICK_TEMPLATES: { title: string; categoryId: CategoryId }[] = [
  { title: 'Тренировка', categoryId: 'sport' },
  { title: 'Встреча', categoryId: 'meetings' },
  { title: 'Учёба', categoryId: 'study' },
  { title: 'Работа', categoryId: 'work' },
  { title: 'Почитать', categoryId: 'rest' },
  { title: 'Купить', categoryId: 'personal' },
]
