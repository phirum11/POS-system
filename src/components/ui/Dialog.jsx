import React, { useEffect } from 'react'
import { X } from 'lucide-react'
import { useI18n } from '../../i18n'
import { cn } from '../../utils/cn'

const Dialog = ({ open, onClose, title, subtitle, children, footer, maxWidth = '670px', className }) => {
  const { t } = useI18n()

  useEffect(() => {
    if (!open) return undefined
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose?.()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.3)' }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.()
      }}
      role="dialog"
      aria-modal="true"
    >
      <div
        style={{ maxWidth, borderRadius: '24px', overflow: 'hidden' }}
        className={cn(
          'w-full rounded-[24px]  border border-[var(--color-border)] bg-[var(--color-white)] shadow-2xl overflow-hidden ',
          className,
        )}
      >
        <div className="flex items-start justify-between gap-4 px-6 pt-6 pb-4">
          <div className="min-w-0">
            <h2 className="text-[22px] font-bold text-[var(--color-ink)] leading-snug">{title}</h2>
            {subtitle ? <p className="mt-1 text-sm text-[var(--color-muted)]">{subtitle}</p> : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('common.close')}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] border border-[var(--color-border)] bg-[var(--color-white)] text-[var(--color-ink)] hover:bg-[var(--color-subtle)] cursor-pointer transition-colors"
          >
            <X className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>

        <div className="px-6 pb-6 space-y-4">{children}</div>

        {footer ? (
          <div className="flex items-center gap-3 border-t border-[var(--color-border)] px-6 py-4 bg-[var(--color-white)]">
            {footer}
          </div>
        ) : null}
      </div>
    </div>
  )
}

export default Dialog
