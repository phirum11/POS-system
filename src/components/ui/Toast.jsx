import React, { useEffect, useRef, useState } from 'react'
import { Check, Info, TriangleAlert, X } from 'lucide-react'
import { useApp } from '../../store/contexts'
import { useI18n } from '../../i18n'
import { combineClassNames } from '../../utils/combineClassNames'

const TOAST_DURATION = 4500

const TOAST_TONES = {
  success: {
    Icon: Check,
    badgeClass: 'bg-[var(--color-success-bg)] text-[var(--color-success)]',
    barClass: 'bg-[var(--color-success)]',
  },
  error: {
    Icon: TriangleAlert,
    badgeClass: 'bg-[var(--color-red-bg)] text-[var(--color-red)]',
    barClass: 'bg-[var(--color-red)]',
  },
  info: {
    Icon: Info,
    badgeClass: 'bg-[var(--color-blue-bg)] text-[var(--color-blue)]',
    barClass: 'bg-[var(--color-blue)]',
  },
}

const ToastItem = ({ toast, dismissToast }) => {
  const { t } = useI18n()
  const [remaining, setRemaining] = useState(TOAST_DURATION)
  const [paused, setPaused] = useState(false)
  const remainingRef = useRef(TOAST_DURATION)
  const startedAtRef = useRef(0)

  const tone = TOAST_TONES[toast.tone] || TOAST_TONES.success
  const Icon = tone.Icon

  useEffect(() => {
    if (paused) return undefined

    startedAtRef.current = Date.now()
    const timer = window.setInterval(() => {
      const next = Math.max(0, remainingRef.current - (Date.now() - startedAtRef.current))
      setRemaining(next)
      if (next === 0) {
        window.clearInterval(timer)
        dismissToast(toast.id)
      }
    }, 50)

    return () => window.clearInterval(timer)
  }, [dismissToast, paused, toast.id])

  const handleMouseEnter = () => {
    const next = Math.max(0, remainingRef.current - (Date.now() - startedAtRef.current))
    remainingRef.current = next
    setRemaining(next)
    setPaused(true)
  }

  const handleMouseLeave = () => {
    setPaused(false)
  }

  const progress = (remaining / TOAST_DURATION) * 100

  return (
    <div
      role="status"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="overflow-hidden rounded-[6px] border border-[var(--color-border)] bg-[var(--color-white)] "
    >
      <div className="flex items-center gap-3 px-3.5 py-3">
        <span
          className={combineClassNames(
            'flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px]',
            tone.badgeClass,
          )}
        >
          <Icon className="h-4 w-4" strokeWidth={1.6} />
        </span>

        <p className="flex-1 text-[13px] font-normal leading-relaxed text-[var(--color-ink)]">
          {toast.message}
        </p>

        <button
          type="button"
          onClick={() => dismissToast(toast.id)}
          aria-label={t('common.close')}
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] text-[var(--color-quiet)] transition-colors hover:bg-[var(--color-subtle)] hover:text-[var(--color-ink)] cursor-pointer"
        >
          <X className="h-4 w-4" strokeWidth={1.6} />
        </button>
      </div>

      <div className="h-[2px] w-full bg-[var(--color-subtle)]">
        <div
          className={combineClassNames('h-full transition-[width] duration-75 ease-linear', tone.barClass)}
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  )
}

const Toast = () => {
  const { toasts, dismissToast } = useApp()
  if (!toasts || toasts.length === 0) return null

  return (
    <div className="fixed top-4 left-4 z-[60] flex w-[min(calc(100vw-2rem),340px)] flex-col gap-2">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} dismissToast={dismissToast} />
      ))}
    </div>
  )
}

export default Toast
