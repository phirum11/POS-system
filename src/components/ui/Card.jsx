import React from 'react'
import { cn } from '../../utils/cn'

const Card = ({ children, dark = false, className, ...props }) => {
  return (
    <div
      className={cn(
        'rounded-[16px] border transition-colors',
        dark
          ? 'bg-[var(--color-dark)] border-[var(--color-dark-line)] text-white'
          : 'bg-[var(--color-white)] border-[var(--color-border)] text-[var(--color-ink)]',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export default Card
