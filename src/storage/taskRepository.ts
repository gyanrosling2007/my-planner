import type { Task } from '../types'

/**
 * Абстракция хранилища: первая версия работает на localStorage,
 * позже сюда можно подставить реализацию с backend/БД.
 */
export interface TaskRepository {
  load(): Task[]
  save(tasks: Task[]): void
}

const STORAGE_KEY = 'my-planner.tasks.v1'

export const localStorageRepository: TaskRepository = {
  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) return []
      const parsed: unknown = JSON.parse(raw)
      if (!Array.isArray(parsed)) return []
      return parsed.filter(
        (t): t is Task =>
          typeof t === 'object' && t !== null && 'id' in t && 'title' in t && 'date' in t,
      )
    } catch {
      return []
    }
  },
  save(tasks) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
    } catch {
      // Хранилище недоступно (приватный режим / переполнение) — молча пропускаем
    }
  },
}
