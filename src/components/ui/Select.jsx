import React from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '../../utils/cn'

const Select = ({ label, options = [], value, onChange, icon: Icon, className, containerClassName, ...props }) => {
  return (
    <div className={cn('space-y-1.5', containerClassName)}>
      {label ? (
        <label className="block text-sm font-medium text-[var(--color-muted)]">{label}</label>
      ) : null}
      <div className="relative flex items-center">
        {Icon ? (
          <span className="pointer-events-none absolute left-3.5 text-[var(--color-muted)]">
            <Icon className="h-4 w-4" strokeWidth={1.8} />
          </span>
        ) : null}
        <select
          value={value}
          onChange={onChange}
          className={cn(
            'h-11 w-full appearance-none rounded-[12px] border border-[var(--color-border)] bg-[var(--color-white)] pr-9 text-sm text-[var(--color-ink)] focus:border-[var(--color-brand)] focus:outline-none cursor-pointer',
            Icon ? 'pl-10' : 'pl-3.5',
            className,
          )}
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3 h-4 w-4 text-[var(--color-muted)]"
          strokeWidth={1.8}
        />
      </div>
    </div>
  )
}

export default Select
