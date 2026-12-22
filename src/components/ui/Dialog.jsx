import React, { useEffect } from 'react'
import { X } from 'lucide-react'
import { useI18n } from '../../i18n'
import { combineClassNames } from '../../utils/combineClassNames'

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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-[2px]"
      style={{ backgroundColor: 'rgba(24, 24, 27, 0.4)' }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.()
      }}
      role="dialog"
      aria-modal="true"
    >
      <div
        style={{ maxWidth, borderRadius: '24px' }}
        className={combineClassNames(
          'flex max-h-[90vh] w-full flex-col overflow-hidden rounded-[6px] border border-[var(--color-border)] bg-[var(--color-white)]',
          className,
        )}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--color-border)]/70 px-6 pt-5 pb-4">
          <div className="min-w-0">
            <h2 className="text-[20px] font-bold text-[var(--color-ink)] leading-snug">{title}</h2>
            {subtitle ? <p className="mt-1 text-sm text-[var(--color-muted)]">{subtitle}</p> : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('common.close')}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] border border-[var(--color-border)] bg-[var(--color-white)] text-[var(--color-muted)] hover:bg-[var(--color-subtle)] hover:text-[var(--color-ink)] cursor-pointer transition-colors"
          >
            <X className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-5 space-y-4">{children}</div>

        {footer ? (
          <div className="flex items-center gap-3 border-t border-[var(--color-border)]/80 bg-[var(--color-subtle)]/45 px-6 py-4">
            {footer}
          </div>
        ) : null}
      </div>
    </div>
  )
}

export default Dialog
