import { Fragment } from 'react'
import type { Task, TimeState } from '../types'
import { minutesOf, nowMinutes, todayISO } from '../utils/date'
import { TaskCard } from './TaskCard'

interface Props {
  tasks: Task[]
  states: Map<string, TimeState>
  selectedDate: string
  now: Date
  onToggleDone: (id: string) => void
  onOpen: (id: string) => void
}

const timeLabel = (d: Date) =>
  `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`

/** Расписание дня: задачи с временем + линия текущего времени */
export function Timeline({ tasks, states, selectedDate, now, onToggleDone, onOpen }: Props) {
  const isToday = selectedDate === todayISO()
  const cur = nowMinutes(now)

  // Индекс, перед которым рисуем линию «сейчас»
  let nowIndex = -1
  if (isToday && tasks.length > 0) {
    nowIndex = tasks.findIndex((t) => minutesOf(t.startTime!) > cur)
    if (nowIndex === -1) nowIndex = tasks.length
  }

  return (
    <div className="space-y-2.5">
      {tasks.map((task, i) => (
        <Fragment key={task.id}>
          {i === nowIndex && <NowLine label={timeLabel(now)} />}
          <div className="flex gap-3">
            <div className="w-11 shrink-0 pt-3.5 text-right">
              <span className="text-[13px] font-semibold text-navy-500 tabular-nums dark:text-navy-300">
                {task.startTime}
              </span>
            </div>
            <div className="min-w-0 flex-1">
              <TaskCard
                task={task}
                state={states.get(task.id) ?? 'plain'}
                onToggleDone={onToggleDone}
                onOpen={onOpen}
              />
            </div>
          </div>
        </Fragment>
      ))}
      {nowIndex === tasks.length && tasks.length > 0 && <NowLine label={timeLabel(now)} />}
    </div>
  )
}

function NowLine({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-2" aria-label={`Текущее время ${label}`}>
      <span className="w-11 shrink-0 text-right text-[12px] font-bold text-sky-500 tabular-nums">
        {label}
      </span>
      <span className="relative flex size-2 shrink-0">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-sky-400 opacity-60" />
        <span className="relative inline-flex size-2 rounded-full bg-sky-500" />
      </span>
      <span className="h-0.5 flex-1 rounded-full bg-sky-400/70" />
    </div>
  )
}
