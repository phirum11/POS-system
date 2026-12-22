import React from 'react'
import { useI18n } from '../../i18n'
import { combineClassNames } from '../../utils/combineClassNames'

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
      className={combineClassNames(
        'overflow-hidden rounded-[6px] border border-[var(--color-border)] bg-[var(--color-white)]',
        className,
      )}
    >
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[var(--color-border)] bg-[var(--color-subtle)]/80 text-[12.5px] font-semibold text-[var(--color-muted)]">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={combineClassNames('px-4 py-3 font-semibold whitespace-nowrap', col.headerClassName)}
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--color-border)]/75">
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
                  className={combineClassNames(
                    'transition-colors',
                    onRowClick ? 'cursor-pointer hover:bg-[var(--color-subtle)]/55' : '',
                  )}
                >
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className={combineClassNames('px-4 py-3 align-middle text-[var(--color-ink)]', col.cellClassName)}
                    >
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
