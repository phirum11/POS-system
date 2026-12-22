import React from 'react'
import { combineClassNames } from '../../utils/combineClassNames'

const VARIANT_CLASSES = {
  primary:
    'bg-[var(--color-brand)] text-white hover:bg-[var(--color-dark-hover)] border border-[var(--color-brand)]',
  outline:
    'bg-[var(--color-white)] text-[var(--color-ink)] border border-[var(--color-border)] hover:bg-[var(--color-subtle)]',
  mint:
    'bg-[var(--color-subtle)] text-[var(--color-ink)] border border-[var(--color-border)] hover:bg-[#e4e4e7]',
  subtle:
    'bg-[var(--color-subtle)] text-[var(--color-text)] border border-[var(--color-border)] hover:bg-[#e4e4e7]',
  ghost:
    'bg-transparent text-[var(--color-text)] border border-transparent hover:bg-[var(--color-subtle)]',
  danger:
    'bg-[var(--color-subtle)] text-[var(--color-ink)] border border-[var(--color-border)] hover:bg-[#e4e4e7]',
}

const SIZE_CLASSES = {
  sm: 'h-8 px-3 text-[13px] rounded-[4px]',
  md: 'h-10 px-4 text-sm rounded-[6px]',
  lg: 'h-11 px-5 text-[15px] rounded-[6px]',
  icon: 'h-9 w-9 p-0 rounded-[6px]',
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
      className={combineClassNames(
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
