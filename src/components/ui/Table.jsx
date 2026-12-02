import React from 'react'
import { useI18n } from '../../i18n'
import { cn } from '../../utils/cn'

const Table = ({
  columns = [],
  data = [],
  onRowClick,
  emptyTitle,
  emptyDescription,
  emptyAction,
  className,
}) => {
  const { t } = useI18n()
  const resolvedEmptyTitle = emptyTitle ?? t('common.noDataTitle')
  const resolvedEmptyDescription = emptyDescription ?? t('common.noDataDescription')

  return (
    <div
      className={cn(
        'overflow-hidden rounded-[16px] border border-[var(--color-border)] bg-[var(--color-white)]',
        className,
      )}
    >
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[var(--color-border)] bg-[var(--color-subtle)] text-[13px] font-medium text-[var(--color-muted)]">
              {columns.map((col) => (
                <th key={col.key} className={cn('px-5 py-3.5 font-medium whitespace-nowrap', col.headerClassName)}>
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--color-border)]">
            {data.length === 0 ? (
              <tr>
                <td colSpan={Math.max(1, columns.length)} className="px-6 py-12 text-center">
                  <p className="text-[15px] font-medium text-[var(--color-ink)]">{resolvedEmptyTitle}</p>
                  <p className="mt-1 text-xs text-[var(--color-muted)]">{resolvedEmptyDescription}</p>
                  {emptyAction ? <div className="mt-4 flex justify-center">{emptyAction}</div> : null}
                </td>
              </tr>
            ) : (
              data.map((row, idx) => (
                <tr
                  key={row.id || idx}
                  onClick={() => onRowClick?.(row)}
                  className={cn(
                    'transition-colors',
                    onRowClick ? 'cursor-pointer hover:bg-[var(--color-subtle)]/60' : '',
                  )}
                >
                  {columns.map((col) => (
                    <td key={col.key} className={cn('px-5 py-3.5 text-[var(--color-ink)]', col.cellClassName)}>
                      {col.render ? col.render(row) : row[col.key] ?? ''}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Table
