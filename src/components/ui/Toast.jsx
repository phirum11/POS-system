import React from 'react'
import { Check, TriangleAlert, X } from 'lucide-react'
import { useApp } from '../../store/contexts'
import { cn } from '../../utils/cn'

const Toast = () => {
  const { toasts, dismissToast } = useApp()
  if (!toasts || toasts.length === 0) return null

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col gap-2 max-w-sm">
      {toasts.map((toast) => {
        const isError = toast.tone === 'error'
        return (
          <div
            key={toast.id}
            className={cn(
              'flex items-center gap-3 rounded-[14px] border px-4 py-3 shadow-lg bg-[var(--color-white)]',
              isError ? 'border-[var(--color-red)]/30' : 'border-[var(--color-border)]',
            )}
          >
            <span
              className={cn(
                'flex h-7 w-7 shrink-0 items-center justify-center rounded-lg',
                isError
                  ? 'bg-[var(--color-red-bg)] text-[var(--color-red)]'
                  : 'bg-[var(--color-mint)] text-[var(--color-brand)]',
              )}
            >
              {isError ? <TriangleAlert className="h-4 w-4" /> : <Check className="h-4 w-4" />}
            </span>
            <p className="text-sm font-medium text-[var(--color-ink)] flex-1">{toast.message}</p>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="text-[var(--color-muted)] hover:text-[var(--color-ink)] cursor-pointer"
              aria-label="បិទ"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )
      })}
    </div>
  )
}

export default Toast
