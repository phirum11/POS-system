import React from 'react'
import { combineClassNames } from '../../utils/combineClassNames'

const TONE_CLASSES = {
  mint: 'bg-[var(--color-success-bg)] text-[var(--color-success)] border border-[var(--color-success-border)]',
  amber: 'bg-[var(--color-amber-bg)] text-[var(--color-amber)] border border-[var(--color-amber-border)]',
  red: 'bg-[var(--color-red-bg)] text-[var(--color-red)] border border-[var(--color-red-border)]',
  blue: 'bg-[var(--color-blue-bg)] text-[var(--color-blue)] border border-[var(--color-blue-border)]',
  neutral: 'bg-[var(--color-subtle)] text-[var(--color-ink)] border border-[var(--color-border)]',
}

const Badge = ({ children, tone = 'mint', className }) => {
  return (
    <span
      className={combineClassNames(
        'inline-flex items-center gap-1.5 rounded-[4px] px-2 h-7 text-xs font-medium whitespace-nowrap',
        TONE_CLASSES[tone] || TONE_CLASSES.neutral,
        className,
      )}
    >
      {children}
    </span>
  )
}

export default Badge
