import React from 'react'
import { cn } from '../../utils/cn'

const TONE_CLASSES = {
  mint: 'bg-[var(--color-mint)] text-[var(--color-brand)]',
  amber: 'bg-[var(--color-amber-bg)] text-[var(--color-amber)]',
  red: 'bg-[var(--color-red-bg)] text-[var(--color-red)]',
  blue: 'bg-[var(--color-blue-bg)] text-[var(--color-blue)]',
  neutral: 'bg-[var(--color-subtle)] text-[var(--color-muted)] border border-[var(--color-border)]',
}

const Badge = ({ children, tone = 'mint', className }) => {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium leading-none whitespace-nowrap',
        TONE_CLASSES[tone] || TONE_CLASSES.neutral,
        className,
      )}
    >
      {children}
    </span>
  )
}

export default Badge
