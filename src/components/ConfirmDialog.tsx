interface Props {
  title: string
  message: string
  confirmLabel: string
  onConfirm: () => void
  onCancel: () => void
}

/** Компактный диалог подтверждения (удаление и т.п.) */
export function ConfirmDialog({ title, message, confirmLabel, onConfirm, onCancel }: Props) {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-6" role="alertdialog" aria-modal="true">
      <div className="absolute inset-0 animate-fade-in bg-navy-950/45" onClick={onCancel} />
      <div className="relative w-full max-w-xs animate-pop-in rounded-2xl bg-white p-5 shadow-card-lg dark:bg-navy-900">
        <h3 className="text-base font-semibold text-navy-900 dark:text-white">{title}</h3>
        <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">{message}</p>
        <div className="mt-4 flex gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 rounded-xl bg-navy-50 py-2.5 text-sm font-medium text-navy-800 transition-colors hover:bg-navy-100 dark:bg-navy-800 dark:text-slate-200 dark:hover:bg-navy-700"
          >
            Отмена
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="flex-1 rounded-xl bg-red-500 py-2.5 text-sm font-medium text-white transition-colors hover:bg-red-600"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}
