import React from 'react'
import { combineClassNames } from '../../utils/combineClassNames'

const Tabs = ({ items = [], activeKey, onChange, variant = 'solid', className }) => {
  return (
    <div className={combineClassNames('flex flex-wrap items-center gap-2', className)}>
      {items.map((item) => {
        const isActive = item.id === activeKey
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onChange?.(item.id)}
            className={combineClassNames(
              'inline-flex h-10 items-center justify-center gap-2 rounded-[6px] px-4 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap',
              variant === 'soft'
                ? isActive
                ? 'bg-[var(--color-brand)] text-white border border-[var(--color-brand)]'
                  : 'bg-[var(--color-white)] text-[var(--color-ink)] border border-[var(--color-border)] hover:bg-[var(--color-subtle)]'
                : isActive
                  ? 'bg-[var(--color-brand)] text-white border border-transparent'
                  : 'bg-[var(--color-white)] text-[var(--color-ink)] border border-[var(--color-border)] hover:bg-[var(--color-subtle)]',
            )}
          >
            {item.icon ? <item.icon className="h-4 w-4" strokeWidth={1.8} /> : null}
            <span>{item.label}</span>
          </button>
        )
      })}
    </div>
  )
}

export default Tabs
