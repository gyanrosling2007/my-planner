import { useCallback, useEffect, useState } from 'react'
import type { Task, TaskDraft } from '../types'
import { localStorageRepository, type TaskRepository } from '../storage/taskRepository'

export interface TasksApi {
  tasks: Task[]
  addTask(draft: TaskDraft): Task
  updateTask(id: string, patch: Partial<Task>): void
  removeTask(id: string): void
  toggleDone(id: string): void
  duplicateTask(id: string, date: string): void
  clearCompleted(date: string): void
}

export function useTasks(repo: TaskRepository = localStorageRepository): TasksApi {
  const [tasks, setTasks] = useState<Task[]>(() => repo.load())

  useEffect(() => {
    repo.save(tasks)
  }, [repo, tasks])

  const addTask = useCallback((draft: TaskDraft): Task => {
    const task: Task = {
      ...draft,
      id: crypto.randomUUID(),
      status: draft.status ?? 'todo',
      createdAt: Date.now(),
    }
    setTasks((prev) => [...prev, task])
    return task
  }, [])

  const updateTask = useCallback((id: string, patch: Partial<Task>) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t
        const next = { ...t, ...patch }
        if (patch.status === 'done' && t.status !== 'done') next.completedAt = Date.now()
        if (patch.status && patch.status !== 'done') next.completedAt = undefined
        return next
      }),
    )
  }, [])

  const removeTask = useCallback((id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const toggleDone = useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t
        return t.status === 'done'
          ? { ...t, status: 'todo', completedAt: undefined }
          : { ...t, status: 'done', completedAt: Date.now() }
      }),
    )
  }, [])

  const duplicateTask = useCallback((id: string, date: string) => {
    setTasks((prev) => {
      const src = prev.find((t) => t.id === id)
      if (!src) return prev
      const copy: Task = {
        ...src,
        id: crypto.randomUUID(),
        date,
        status: 'todo',
        createdAt: Date.now(),
        completedAt: undefined,
      }
      return [...prev, copy]
    })
  }, [])

  const clearCompleted = useCallback((date: string) => {
    setTasks((prev) => prev.filter((t) => !(t.date === date && t.status === 'done')))
  }, [])

  return { tasks, addTask, updateTask, removeTask, toggleDone, duplicateTask, clearCompleted }
}
