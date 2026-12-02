import React from 'react'
import { Search } from 'lucide-react'
import { useI18n } from '../../i18n'
import { cn } from '../../utils/cn'

const SearchInput = React.forwardRef(
  ({ value, onChange, placeholder, className, icon: Icon = Search, ...props }, ref) => {
    const { t } = useI18n()
    const resolvedPlaceholder = placeholder ?? t('common.searchPlaceholder')

    return (
      <div className={cn('relative flex-1 min-w-[200px]', className)}>
        <div className="relative flex items-center">
          <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-[var(--color-muted)]">
            <Icon className="h-4 w-4" strokeWidth={1.8} />
          </span>
          <input
            ref={ref}
            type="search"
            value={value}
            onChange={onChange}
            placeholder={resolvedPlaceholder}
            className="h-11 w-full rounded-[12px] border border-[var(--color-border)] bg-[var(--color-white)] pl-10 pr-4 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-quiet)] focus:border-[var(--color-brand)] focus:outline-none transition-colors"
            {...props}
          />
        </div>
      </div>
    )
  },
)

SearchInput.displayName = 'SearchInput'

export default SearchInput
