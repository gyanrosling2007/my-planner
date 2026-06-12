import { CalendarIcon } from './icons'

interface Props {
  title: string
  hint: string
}

export function EmptyState({ title, hint }: Props) {
  return (
    <div className="flex flex-col items-center rounded-3xl border-2 border-dashed border-navy-200 px-6 py-10 text-center dark:border-navy-700">
      <div className="flex size-14 items-center justify-center rounded-2xl bg-navy-100 text-navy-500 dark:bg-navy-800 dark:text-navy-300">
        <CalendarIcon size={26} />
      </div>
      <p className="mt-3 text-[15px] font-semibold text-navy-800 dark:text-slate-200">{title}</p>
      <p className="mt-1 max-w-[240px] text-[13px] text-slate-500 dark:text-slate-400">{hint}</p>
    </div>
  )
}
