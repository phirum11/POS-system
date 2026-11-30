import React from 'react'
import { cn } from '../../utils/cn'

const VARIANT_CLASSES = {
  primary:
    'bg-[var(--color-brand)] text-white hover:bg-[var(--color-green)] border border-transparent shadow-xs',
  outline:
    'bg-[var(--color-white)] text-[var(--color-ink)] border border-[var(--color-border)] hover:bg-[var(--color-subtle)]',
  mint:
    'bg-[var(--color-mint)] text-[var(--color-brand)] border border-transparent hover:bg-[#d8ecde]',
  subtle:
    'bg-[var(--color-subtle)] text-[var(--color-text)] border border-transparent hover:bg-[#e7ede5]',
  ghost:
    'bg-transparent text-[var(--color-text)] border border-transparent hover:bg-[var(--color-subtle)]',
  danger:
    'bg-[var(--color-red-bg)] text-[var(--color-red)] border border-transparent hover:bg-[#f6dcd7]',
}

const SIZE_CLASSES = {
  sm: 'h-9 px-3 text-[13px] rounded-[10px]',
  md: 'h-11 px-4 text-sm rounded-[12px]',
  lg: 'h-12 px-5 text-[15px] rounded-[12px]',
  icon: 'h-10 w-10 p-0 rounded-[12px]',
}

const Button = ({
  children,
  variant = 'outline',
  size = 'md',
  type = 'button',
  disabled = false,
  className,
  ...props
}) => {
  return (
    <button
      type={type}
      disabled={disabled}
      className={cn(
        'inline-flex items-center justify-center gap-2 font-medium transition-colors cursor-pointer select-none whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed',
        VARIANT_CLASSES[variant] || VARIANT_CLASSES.outline,
        SIZE_CLASSES[size] || SIZE_CLASSES.md,
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button
