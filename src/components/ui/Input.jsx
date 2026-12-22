import React from 'react'
import { combineClassNames } from '../../utils/combineClassNames'

const Input = React.forwardRef(
  ({ label, icon: Icon, hint, error, className, containerClassName, ...props }, ref) => {
    return (
      <div className={combineClassNames('space-y-1.5', containerClassName)}>
        {label ? (
          <label className="block text-sm font-medium text-[var(--color-muted)]">{label}</label>
        ) : null}
        <div className="relative flex items-center">
          {Icon ? (
            <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-[var(--color-muted)]">
              <Icon className="h-4 w-4" strokeWidth={1.8} />
            </span>
          ) : null}
          <input
            ref={ref}
            className={combineClassNames(
              'h-10 w-full rounded-[6px] border border-[var(--color-border)] bg-[var(--color-white)] text-sm text-[var(--color-ink)] placeholder:text-[var(--color-quiet)] focus:border-[var(--color-brand)] focus:outline-none',
              Icon ? 'pl-10 pr-3.5' : 'px-3.5',
              error ? 'border-[var(--color-red)]' : '',
              className,
            )}
            {...props}
          />
        </div>
        {error ? <p className="text-xs text-[var(--color-red)]">{error}</p> : null}
        {!error && hint ? <p className="text-xs text-[var(--color-muted)]">{hint}</p> : null}
      </div>
    )
  },
)

Input.displayName = 'Input'

export default Input
