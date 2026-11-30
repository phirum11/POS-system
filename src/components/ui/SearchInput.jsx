import React from 'react'
import { Search } from 'lucide-react'
import { cn } from '../../utils/cn'

const SearchInput = React.forwardRef(
  ({ value, onChange, placeholder = 'ស្វែងរក...', className, ...props }, ref) => {
    return (
      <div className={cn('relative flex-1 min-w-[200px]', className)}>
        <Search
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-muted)]"
          strokeWidth={1.8}
        />
        <input
          ref={ref}
          type="search"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="h-11 w-full rounded-[12px] border border-[var(--color-border)] bg-[var(--color-white)] pl-10 pr-4 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-quiet)] focus:border-[var(--color-brand)] focus:outline-none transition-colors"
          {...props}
        />
      </div>
    )
  },
)

SearchInput.displayName = 'SearchInput'

export default SearchInput
