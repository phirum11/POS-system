import React from 'react'
import { ChevronDown, Clock } from 'lucide-react'
import { cn } from '../../../utils/cn'
import { REPORT_RANGES } from '../reportRanges'

const DateRangeSelect = ({ value, onChange }) => (
  <div className="relative inline-flex max-w-full items-center">
    <Clock
      className="pointer-events-none absolute left-3 size-4 text-[var(--color-brand)]"
      strokeWidth={1.8}
      aria-hidden="true"
    />
    <select
      aria-label="រយៈពេលរបាយការណ៍"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className={cn(
        'peer h-11 w-48 max-w-full cursor-pointer appearance-none rounded-xl border border-[var(--color-border)]',
        'bg-[var(--color-white)] pr-9 pl-9 text-sm leading-normal font-semibold text-[var(--color-ink)] shadow-xs',
        'hover:border-[var(--color-brand)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand)]',
        'open:border-[var(--color-brand)] supports-[appearance:base-select]:[appearance:base-select]',
        'supports-[appearance:base-select]:items-center [&::picker-icon]:hidden',
        '[&::picker(select)]:[appearance:base-select] [&::picker(select)]:mt-1.5 [&::picker(select)]:rounded-xl',
        '[&::picker(select)]:border [&::picker(select)]:border-[var(--color-border)] [&::picker(select)]:bg-[var(--color-white)]',
        '[&::picker(select)]:p-1.5 [&::picker(select)]:shadow-lg',
      )}
    >
      {Object.entries(REPORT_RANGES).map(([range, { label }]) => (
        <option
          key={range}
          value={range}
          className={cn(
            'flex min-h-11 items-center gap-2 rounded-lg px-2.5 hover:bg-[var(--color-subtle)]',
            'checked:bg-[var(--color-mint)] checked:text-[var(--color-brand)]',
            'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--color-brand)]',
            '[&::checkmark]:ml-auto [&::checkmark]:[order:1]',
          )}
        >
          {label}
        </option>
      ))}
    </select>
    <ChevronDown
      className="pointer-events-none absolute right-3 size-4 text-[var(--color-muted)] peer-open:rotate-180"
      strokeWidth={1.8}
      aria-hidden="true"
    />
  </div>
)

export default DateRangeSelect
