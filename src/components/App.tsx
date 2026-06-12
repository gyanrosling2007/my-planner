import { useMemo, useState } from 'react'
import type { CategoryId, StatusFilter, Task, TaskDraft, TimeState } from '../types'
import { useTasks } from '../hooks/useTasks'
import { useNow } from '../hooks/useNow'
import { useTheme } from '../hooks/useTheme'
import {
  dayProgress,
  markNext,
  matchesSearch,
  matchesStatusFilter,
  sortByTime,
  sortUntimed,
  timeState,
} from '../utils/task'
import { relativeDayLabel, todayISO } from '../utils/date'
import { Header } from './Header'
import { WeekStrip } from './WeekStrip'
import { ProgressCard } from './ProgressCard'
import { FilterBar } from './FilterBar'
import { Timeline } from './Timeline'
import { TaskCard } from './TaskCard'
import { WeekStats } from './WeekStats'
import { EmptyState } from './EmptyState'
import { Fab } from './Fab'
import { Sheet } from './Sheet'
import { TaskForm } from './TaskForm'
import { TaskDetails } from './TaskDetails'
import { ConfirmDialog } from './ConfirmDialog'
import { CalendarIcon, PlusIcon, SearchIcon } from './icons'

type SheetState =
  | { mode: 'create' }
  | { mode: 'details'; id: string }
  | { mode: 'edit'; id: string }
  | null

export default function App() {
  const { tasks, addTask, updateTask, removeTask, toggleDone, duplicateTask, clearCompleted } =
    useTasks()
  const now = useNow()
  const { theme, toggleTheme } = useTheme()

  const [selectedDate, setSelectedDate] = useState(todayISO())
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [categoryFilter, setCategoryFilter] = useState<CategoryId | null>(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [sheet, setSheet] = useState<SheetState>(null)
  const [confirmClear, setConfirmClear] = useState(false)

  const dayTasks = useMemo(
    () => tasks.filter((t) => t.date === selectedDate),
    [tasks, selectedDate],
  )

  const visible = useMemo(
    () =>
      dayTasks.filter(
        (t) =>
          matchesStatusFilter(t, statusFilter, now) &&
          (!categoryFilter || t.categoryId === categoryFilter),
      ),
    [dayTasks, statusFilter, categoryFilter, now],
  )

  const timed = useMemo(() => sortByTime(visible.filter((t) => t.startTime)), [visible])
  const untimed = useMemo(() => sortUntimed(visible.filter((t) => !t.startTime)), [visible])

  const states = useMemo(() => {
    const map = new Map<string, TimeState>(visible.map((t) => [t.id, timeState(t, now)]))
    if (selectedDate === todayISO()) markNext(map, timed)
    return map
  }, [visible, timed, now, selectedDate])

  const progress = useMemo(() => dayProgress(dayTasks, now), [dayTasks, now])
  const doneCount = dayTasks.filter((t) => t.status === 'done').length

  const searchActive = searchOpen && query.trim().length > 0
  const searchResults = useMemo(() => {
    if (!searchActive) return []
    return tasks
      .filter((t) => matchesSearch(t, query))
      .sort((a, b) => a.date.localeCompare(b.date) || (a.startTime ?? '').localeCompare(b.startTime ?? ''))
  }, [tasks, query, searchActive])

  const openTask = (id: string) => setSheet({ mode: 'details', id })
  const sheetTask: Task | undefined =
    sheet && sheet.mode !== 'create' ? tasks.find((t) => t.id === sheet.id) : undefined

  const handleCreate = (draft: TaskDraft) => {
    addTask(draft)
    if (draft.date !== selectedDate) setSelectedDate(draft.date)
    setSheet(null)
  }

  const handleEdit = (draft: TaskDraft) => {
    if (sheet?.mode === 'edit') {
      updateTask(sheet.id, draft)
      setSheet({ mode: 'details', id: sheet.id })
    }
  }

  const newTaskButton = (
    <button
      type="button"
      onClick={() => setSheet({ mode: 'create' })}
      className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-br from-navy-700 to-navy-900 py-3.5 text-[15px] font-semibold text-white shadow-card transition-transform hover:scale-[1.01] active:scale-[0.98] dark:from-navy-200 dark:to-navy-50 dark:text-navy-900"
    >
      <PlusIcon size={18} /> Новая задача
    </button>
  )

  const scheduleSection = (
    <section>
      <h2 className="mb-2.5 flex items-baseline justify-between text-[15px] font-semibold text-navy-900 dark:text-white">
        Расписание
        {timed.length > 0 && (
          <span className="text-[13px] font-medium text-slate-400">{timed.length}</span>
        )}
      </h2>
      {timed.length > 0 ? (
        <Timeline
          tasks={timed}
          states={states}
          selectedDate={selectedDate}
          now={now}
          onToggleDone={toggleDone}
          onOpen={openTask}
        />
      ) : (
        <EmptyState
          title="Расписание свободно"
          hint="Добавьте событие с точным временем — оно появится здесь"
        />
      )}
    </section>
  )

  const untimedSection = (
    <section>
      <h2 className="mb-2.5 flex items-baseline justify-between text-[15px] font-semibold text-navy-900 dark:text-white">
        Задачи на день
        {untimed.length > 0 && (
          <span className="text-[13px] font-medium text-slate-400">{untimed.length}</span>
        )}
      </h2>
      {untimed.length > 0 ? (
        <div className="space-y-2.5">
          {untimed.map((t) => (
            <TaskCard
              key={t.id}
              task={t}
              state={states.get(t.id) ?? 'plain'}
              onToggleDone={toggleDone}
              onOpen={openTask}
              showTime={false}
            />
          ))}
        </div>
      ) : (
        <EmptyState title="Задач без времени нет" hint="Сюда попадают дела без привязки к часам" />
      )}
      {doneCount > 0 && (
        <button
          type="button"
          onClick={() => setConfirmClear(true)}
          className="mt-3 w-full rounded-xl border border-navy-200 py-2.5 text-[13px] font-medium text-slate-500 transition-colors hover:bg-navy-50 dark:border-navy-700 dark:text-slate-400 dark:hover:bg-navy-800"
        >
          Очистить выполненные ({doneCount})
        </button>
      )}
    </section>
  )

  const searchSection = (
    <section>
      <h2 className="mb-2.5 text-[15px] font-semibold text-navy-900 dark:text-white">
        Результаты поиска{' '}
        <span className="text-[13px] font-medium text-slate-400">{searchResults.length}</span>
      </h2>
      {searchResults.length > 0 ? (
        <div className="space-y-2.5">
          {searchResults.map((t) => (
            <div key={t.id}>
              <p className="mb-1 flex items-center gap-1.5 pl-1 text-[12px] font-semibold text-navy-400 uppercase dark:text-navy-300">
                <CalendarIcon size={12} /> {relativeDayLabel(t.date)}
              </p>
              <TaskCard
                task={t}
                state={timeState(t, now)}
                onToggleDone={toggleDone}
                onOpen={openTask}
              />
            </div>
          ))}
        </div>
      ) : (
        <EmptyState title="Ничего не найдено" hint="Попробуйте изменить запрос" />
      )}
    </section>
  )

  return (
    <div className="min-h-dvh">
      <div className="safe-top mx-auto max-w-md px-4 pt-4 pb-28 lg:grid lg:max-w-6xl lg:grid-cols-[260px_minmax(0,1fr)] lg:items-start lg:gap-8 lg:px-8 lg:pt-8 lg:pb-16 xl:max-w-7xl xl:grid-cols-[260px_minmax(0,1fr)_330px]">
        {/* Левая колонка — десктоп */}
        <aside className="hidden lg:sticky lg:top-8 lg:flex lg:flex-col lg:gap-5">
          <div className="flex items-center gap-2.5 px-1">
            <div className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-navy-700 to-navy-900 text-white shadow-card dark:from-navy-300 dark:to-navy-100 dark:text-navy-900">
              <CalendarIcon size={20} />
            </div>
            <div>
              <p className="text-[15px] leading-tight font-bold text-navy-900 dark:text-white">
                My Planner
              </p>
              <p className="text-[12px] text-slate-400">личный планировщик</p>
            </div>
          </div>
          {newTaskButton}
          <FilterBar
            statusFilter={statusFilter}
            onStatusFilter={setStatusFilter}
            categoryFilter={categoryFilter}
            onCategoryFilter={setCategoryFilter}
          />
          <WeekStats tasks={tasks} selectedDate={selectedDate} />
        </aside>

        {/* Центр */}
        <main className="space-y-5">
          <Header
            selectedDate={selectedDate}
            theme={theme}
            onToggleTheme={toggleTheme}
            searchOpen={searchOpen}
            onToggleSearch={() => {
              setSearchOpen((v) => !v)
              setQuery('')
            }}
          />

          {searchOpen && (
            <div className="relative animate-fade-in">
              <SearchIcon
                size={16}
                className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400"
              />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Поиск по всем задачам…"
                className="w-full rounded-2xl border border-navy-200 bg-white py-3 pr-4 pl-10 text-[15px] text-navy-900 shadow-card outline-none placeholder:text-slate-400 focus:border-navy-500 dark:border-navy-700 dark:bg-navy-900 dark:text-white dark:focus:border-navy-400"
              />
            </div>
          )}

          {searchActive ? (
            searchSection
          ) : (
            <>
              <WeekStrip selectedDate={selectedDate} onSelect={setSelectedDate} tasks={tasks} />
              <div className="xl:hidden">
                <ProgressCard progress={progress} />
              </div>
              <div className="lg:hidden">
                <FilterBar
                  statusFilter={statusFilter}
                  onStatusFilter={setStatusFilter}
                  categoryFilter={categoryFilter}
                  onCategoryFilter={setCategoryFilter}
                />
              </div>
              {scheduleSection}
              <div className="xl:hidden">{untimedSection}</div>
              <div className="lg:hidden">
                <WeekStats tasks={tasks} selectedDate={selectedDate} />
              </div>
            </>
          )}
        </main>

        {/* Правая колонка — широкий десктоп */}
        <aside className="hidden xl:sticky xl:top-8 xl:flex xl:flex-col xl:gap-5">
          <ProgressCard progress={progress} />
          {untimedSection}
        </aside>
      </div>

      <Fab onClick={() => setSheet({ mode: 'create' })} />

      {sheet?.mode === 'create' && (
        <Sheet title="Новая задача" onClose={() => setSheet(null)}>
          <TaskForm defaultDate={selectedDate} onSubmit={handleCreate} />
        </Sheet>
      )}

      {sheet?.mode === 'details' && sheetTask && (
        <Sheet title="Задача" onClose={() => setSheet(null)}>
          <TaskDetails
            task={sheetTask}
            onEdit={() => setSheet({ mode: 'edit', id: sheetTask.id })}
            onStatus={(status) => updateTask(sheetTask.id, { status })}
            onDuplicate={(date) => {
              duplicateTask(sheetTask.id, date)
              setSheet(null)
            }}
            onDelete={() => {
              removeTask(sheetTask.id)
              setSheet(null)
            }}
          />
        </Sheet>
      )}

      {sheet?.mode === 'edit' && sheetTask && (
        <Sheet title="Изменить задачу" onClose={() => setSheet({ mode: 'details', id: sheetTask.id })}>
          <TaskForm initial={sheetTask} defaultDate={selectedDate} onSubmit={handleEdit} />
        </Sheet>
      )}

      {confirmClear && (
        <ConfirmDialog
          title="Очистить выполненные?"
          message={`Выполненные задачи этого дня (${doneCount}) будут удалены.`}
          confirmLabel="Очистить"
          onConfirm={() => {
            clearCompleted(selectedDate)
            setConfirmClear(false)
          }}
          onCancel={() => setConfirmClear(false)}
        />
      )}
    </div>
  )
}
