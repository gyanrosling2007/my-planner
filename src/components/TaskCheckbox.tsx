import { CheckIcon } from './icons'

interface Props {
  checked: boolean
  color: string
  onToggle: () => void
}

/** Круглая галочка выполнения с цветом категории */
export function TaskCheckbox({ checked, color, onToggle }: Props) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={checked ? 'Снять отметку' : 'Отметить выполненной'}
      onClick={(e) => {
        e.stopPropagation()
        onToggle()
      }}
      className="flex size-7 shrink-0 items-center justify-center rounded-full border-2 transition-all active:scale-90"
      style={
        checked
          ? { backgroundColor: color, borderColor: color, color: '#fff' }
          : { borderColor: `${color}66`, color: 'transparent' }
      }
    >
      <CheckIcon size={15} strokeWidth={3} />
    </button>
  )
}
