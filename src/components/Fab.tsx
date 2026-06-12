import { PlusIcon } from './icons'

interface Props {
  onClick: () => void
}

/** Плавающая кнопка добавления (мобильная версия) */
export function Fab({ onClick }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Добавить задачу"
      className="fixed right-5 bottom-[calc(1.25rem+env(safe-area-inset-bottom))] z-40 flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-navy-700 to-navy-900 text-white shadow-fab transition-transform hover:scale-105 active:scale-95 lg:hidden dark:from-navy-300 dark:to-navy-100 dark:text-navy-900"
    >
      <PlusIcon size={26} />
    </button>
  )
}
