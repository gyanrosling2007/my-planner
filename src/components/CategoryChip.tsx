import type { Category } from '../types'
import { CategoryIcon } from './icons'

interface Props {
  category: Category
  active?: boolean
  onClick?: () => void
  compact?: boolean
}

/** Цветной чип категории: в фильтрах, форме и карточках */
export function CategoryChip({ category, active, onClick, compact }: Props) {
  const base = compact
    ? 'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium'
    : 'inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-all'

  const style = active
    ? { backgroundColor: category.color, color: '#fff' }
    : { backgroundColor: `${category.color}1a`, color: category.color }

  if (!onClick) {
    return (
      <span className={base} style={style}>
        <CategoryIcon icon={category.icon} size={compact ? 11 : 14} />
        {category.label}
      </span>
    )
  }

  return (
    <button type="button" onClick={onClick} className={`${base} active:scale-95`} style={style}>
      <CategoryIcon icon={category.icon} size={compact ? 11 : 14} />
      {category.label}
    </button>
  )
}
