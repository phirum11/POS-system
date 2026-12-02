import React, { useState } from 'react'
import Card from '../../../components/ui/Card'
import Pagination from '../../../components/ui/Pagination'
import TableCard from './TableCard'
import { TableCounterIcon } from '../../../components/shared/Icons'
import { TABLE_STATUS_META } from '../../../config/constants'
import { useI18n } from '../../../i18n'

const TableFloorPlan = ({ tables = [], onTableAction }) => {
  const { t } = useI18n()
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(9)
  const totalPages = Math.max(1, Math.ceil(tables.length / pageSize))
  const safePage = Math.min(page, totalPages)
  const pagedTables = tables.slice((safePage - 1) * pageSize, safePage * pageSize)

  const counts = {
    available: tables.filter((tb) => tb.status === 'available').length,
    occupied: tables.filter((tb) => tb.status === 'occupied').length,
    billing: tables.filter((tb) => tb.status === 'billing').length,
  }

  return (
    <div className="space-y-4">
      <Card className="px-5 py-3.5 flex flex-wrap items-center gap-6 text-sm text-[var(--color-ink)]">
        {Object.entries(TABLE_STATUS_META).map(([key, meta]) => (
          <span key={key} className="inline-flex items-center gap-2 font-medium">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: meta.dotColor }} />
            <span>
              {t(meta.labelKey)} {counts[key] || 0}
            </span>
          </span>
        ))}
      </Card>

      {tables.length === 0 ? (
        <Card className="p-12 flex flex-col items-center justify-center text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-[var(--color-mint)] text-[var(--color-brand)]">
            <TableCounterIcon className="h-6 w-6" strokeWidth={1.8} />
          </span>
          <p className="mt-3 text-base font-bold text-[var(--color-ink)]">{t('tables.emptyTitle')}</p>
          <p className="mt-1 text-xs text-[var(--color-muted)]">{t('tables.emptyDesc')}</p>
        </Card>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {pagedTables.map((table) => (
              <TableCard key={table.id} table={table} onAction={onTableAction} />
            ))}
          </div>
          <Pagination
            page={safePage}
            totalPages={totalPages}
            totalItems={tables.length}
            showingCount={pagedTables.length}
            onPageChange={setPage}
            pageSize={pageSize}
            pageSizeOptions={[6, 9, 18]}
            onPageSizeChange={(nextSize) => {
              setPageSize(nextSize)
              setPage(1)
            }}
          />
        </>
      )}
    </div>
  )
}

export default TableFloorPlan
