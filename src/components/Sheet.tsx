import { useEffect, type ReactNode } from 'react'
import { XIcon } from './icons'

interface Props {
  title: string
  onClose: () => void
  children: ReactNode
}

/**
 * На телефоне — bottom sheet, на десктопе — модальное окно по центру.
 * Поведение переключается чисто через CSS-брейкпоинты.
 */
export function Sheet({ title, onClose, children }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className="absolute inset-0 animate-fade-in bg-navy-950/45 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div className="relative flex max-h-[92dvh] w-full animate-sheet-up flex-col rounded-t-3xl bg-white shadow-card-lg sm:max-h-[85dvh] sm:max-w-lg sm:animate-pop-in sm:rounded-3xl dark:bg-navy-900">
        <div className="mx-auto mt-2.5 h-1 w-10 shrink-0 rounded-full bg-navy-200 sm:hidden dark:bg-navy-700" />
        <div className="flex shrink-0 items-center justify-between px-5 pt-3 pb-1 sm:pt-5">
          <h2 className="text-lg font-semibold text-navy-900 dark:text-white">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть"
            className="flex size-8 items-center justify-center rounded-full bg-navy-50 text-slate-500 transition-colors hover:bg-navy-100 dark:bg-navy-800 dark:text-slate-400 dark:hover:bg-navy-700"
          >
            <XIcon size={16} />
          </button>
        </div>
        <div className="safe-bottom overflow-y-auto px-5 pt-2 pb-6">{children}</div>
      </div>
    </div>
  )
}
