import React from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useI18n } from '../../i18n'
import { formatNumberByLanguage } from '../../utils/formatDate'
import Select from './Select'

function buildPageNumbers(currentPage, totalPages) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1)
  }

  const pages = new Set([1, totalPages, currentPage - 1, currentPage, currentPage + 1])
  if (currentPage <= 3) {
    pages.add(2)
    pages.add(3)
    pages.add(4)
  }
  if (currentPage >= totalPages - 2) {
    pages.add(totalPages - 3)
    pages.add(totalPages - 2)
    pages.add(totalPages - 1)
  }

  const sorted = [...pages].filter((n) => n >= 1 && n <= totalPages).sort((a, b) => a - b)
  const result = []
  sorted.forEach((n, index) => {
    if (index > 0 && n - sorted[index - 1] > 1) {
      result.push(`ellipsis-${sorted[index - 1]}-${n}`)
    }
    result.push(n)
  })
  return result
}

const DEFAULT_PAGE_SIZE_OPTIONS = [8, 10, 20, 50]

const Pagination = ({
  page = 1,
  totalPages = 1,
  totalItems = 0,
  showingCount = 0,
  onPageChange,
  pageSize,
  pageSizeOptions = DEFAULT_PAGE_SIZE_OPTIONS,
  onPageSizeChange,
}) => {
  const { language, t } = useI18n()
  const safeTotal = Math.max(1, totalPages)
  const safePage = Math.min(Math.max(1, page), safeTotal)
  const items = buildPageNumbers(safePage, safeTotal)

  const resolvedOptions = pageSize && !pageSizeOptions.includes(pageSize)
    ? [...pageSizeOptions, pageSize].sort((a, b) => a - b)
    : pageSizeOptions

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 pt-4 text-sm text-[var(--color-muted)]">
      <div className="flex flex-wrap items-center gap-3">
        <span>{t('common.showingOf', { showing: showingCount, total: totalItems })}</span>
        {onPageSizeChange && pageSize ? (
          <Select
            aria-label={t('common.pageSize', { count: pageSize })}
            value={String(pageSize)}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            options={resolvedOptions.map((size) => ({
              value: String(size),
              label: t('common.pageSize', { count: formatNumberByLanguage(size, language) }),
            }))}
            containerClassName="w-auto min-w-[122px]"
            className="h-9 py-1.5 text-xs font-medium whitespace-nowrap"
          />
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => onPageChange?.(Math.max(1, safePage - 1))}
          disabled={safePage <= 1}
          aria-label={t('common.prevPage')}
          className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-[var(--color-border)] bg-[var(--color-white)] text-[var(--color-ink)] hover:bg-[var(--color-subtle)] disabled:opacity-45 cursor-pointer disabled:cursor-not-allowed transition-colors"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.8} />
        </button>

        {items.map((item) =>
          typeof item === 'string' ? (
            <span
              key={item}
              className="flex h-9 min-w-7 items-center justify-center px-1 text-xs font-semibold text-[var(--color-muted)] select-none"
              aria-hidden="true"
            >
              ...
            </span>
          ) : (
            <button
              key={item}
              type="button"
              onClick={() => onPageChange?.(item)}
              aria-label={t('common.pageNumber', { page: formatNumberByLanguage(item, language) })}
              aria-current={item === safePage ? 'page' : undefined}
              className={
                item === safePage
                  ? 'flex h-9 min-w-9 items-center justify-center rounded-[10px] border border-[var(--color-brand)]/25 bg-[var(--color-mint)] px-3 text-sm font-semibold text-[var(--color-brand)] cursor-default'
                  : 'flex h-9 min-w-9 items-center justify-center rounded-[10px] border border-[var(--color-border)] bg-[var(--color-white)] px-3 text-sm font-medium text-[var(--color-ink)] hover:bg-[var(--color-subtle)] cursor-pointer transition-colors'
              }
            >
              {formatNumberByLanguage(item, language)}
            </button>
          ),
        )}

        <button
          type="button"
          onClick={() => onPageChange?.(Math.min(safeTotal, safePage + 1))}
          disabled={safePage >= safeTotal}
          aria-label={t('common.nextPage')}
          className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-[var(--color-border)] bg-[var(--color-white)] text-[var(--color-ink)] hover:bg-[var(--color-subtle)] disabled:opacity-45 cursor-pointer disabled:cursor-not-allowed transition-colors"
        >
          <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
        </button>
      </div>
    </div>
  )
}

export default Pagination
