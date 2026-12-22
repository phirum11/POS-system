import React from 'react'
import { combineClassNames } from '../../utils/combineClassNames'

const Card = ({ children, dark = false, className, ...props }) => {
  return (
    <div
      className={combineClassNames(
        'rounded-[6px] border',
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
