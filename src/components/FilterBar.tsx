import type { CategoryId, StatusFilter } from '../types'
import { CATEGORIES } from '../data/categories'
import { CategoryChip } from './CategoryChip'

interface Props {
  statusFilter: StatusFilter
  onStatusFilter: (f: StatusFilter) => void
  categoryFilter: CategoryId | null
  onCategoryFilter: (c: CategoryId | null) => void
}

const STATUS_OPTIONS: { value: StatusFilter; label: string }[] = [
  { value: 'all', label: 'Все' },
  { value: 'active', label: 'Активные' },
  { value: 'done', label: 'Выполненные' },
  { value: 'overdue', label: 'Просроченные' },
]

/** Горизонтальная лента фильтров: статус + категории */
export function FilterBar({ statusFilter, onStatusFilter, categoryFilter, onCategoryFilter }: Props) {
  return (
    <div className="space-y-2">
      <div className="no-scrollbar -mx-4 flex gap-1.5 overflow-x-auto px-4 lg:mx-0 lg:flex-wrap lg:px-0">
        {STATUS_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => onStatusFilter(opt.value)}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-all active:scale-95 ${
              statusFilter === opt.value
                ? 'bg-navy-900 text-white shadow-card dark:bg-navy-100 dark:text-navy-900'
                : 'bg-white text-navy-700 shadow-card hover:bg-navy-100 dark:bg-navy-900 dark:text-slate-300 dark:hover:bg-navy-800'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
      <div className="no-scrollbar -mx-4 flex gap-1.5 overflow-x-auto px-4 lg:mx-0 lg:flex-wrap lg:px-0">
        {CATEGORIES.map((c) => (
          <span key={c.id} className="shrink-0">
            <CategoryChip
              category={c}
              active={categoryFilter === c.id}
              onClick={() => onCategoryFilter(categoryFilter === c.id ? null : c.id)}
            />
          </span>
        ))}
      </div>
    </div>
  )
}
