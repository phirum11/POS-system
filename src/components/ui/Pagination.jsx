import React from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { toKhmerDigits } from '../../utils/formatDate'

const Pagination = ({ page = 1, totalPages = 1, totalItems = 0, showingCount = 0, onPageChange }) => {
  const safeTotal = Math.max(1, totalPages)

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 pt-4 text-sm text-[var(--color-muted)]">
      <span>
        បង្ហាញ {showingCount} ក្នុងចំណោម {totalItems}
      </span>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onPageChange?.(Math.max(1, page - 1))}
          disabled={page <= 1}
          aria-label="ទំព័រមុន"
          className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-[var(--color-border)] bg-[var(--color-white)] text-[var(--color-ink)] hover:bg-[var(--color-subtle)] disabled:opacity-45 cursor-pointer disabled:cursor-not-allowed"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.8} />
        </button>

        <span className="flex h-9 min-w-9 items-center justify-center rounded-[10px] bg-[var(--color-mint)] px-3 text-sm font-semibold text-[var(--color-brand)]">
          {toKhmerDigits(page)}
        </span>

        <button
          type="button"
          onClick={() => onPageChange?.(Math.min(safeTotal, page + 1))}
          disabled={page >= safeTotal}
          aria-label="ទំព័របន្ទាប់"
          className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-[var(--color-border)] bg-[var(--color-white)] text-[var(--color-ink)] hover:bg-[var(--color-subtle)] disabled:opacity-45 cursor-pointer disabled:cursor-not-allowed"
        >
          <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
        </button>
      </div>
    </div>
  )
}

export default Pagination
