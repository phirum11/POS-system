import React, { useState } from 'react'
import { Banknote, Check, Clock, Minus, Package, Plus, RefreshCw, Wallet } from 'lucide-react'
import Card from '../../../components/ui/Card'
import Button from '../../../components/ui/Button'
import Table from '../../../components/ui/Table'
import Pagination from '../../../components/ui/Pagination'
import { useCurrency } from '../../../hooks/useCurrency'
import { useI18n } from '../../../i18n'
import { formatTime } from '../../../utils/formatDate'

const ShiftSummary = ({
  activeShift = null,
  lastClosedShift = null,
  cashMovements = [],
  netCashMovement = 0,
  expectedCash = 0,
  onCashIn,
  onCashOut,
}) => {
  const { formatKHR } = useCurrency()
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(8)
  const totalPages = Math.max(1, Math.ceil(cashMovements.length / pageSize))
  const safePage = Math.min(page, totalPages)
  const pagedMovements = cashMovements.slice((safePage - 1) * pageSize, safePage * pageSize)
  const { t } = useI18n()

  const summarySource = activeShift || lastClosedShift
  const openingCash = summarySource?.openingCash || 0
  const cashSales = summarySource?.cashSales || 0
  const salesCount = summarySource?.cashSalesCount || 0

  const getMovementTypeLabel = (row) => {
    if (row.type === 'open' || row.type === 'in' || row.type === 'out') {
      return t(`shifts.movementTypes.${row.type}`)
    }
    return row.label || ''
  }

  const getMovementNote = (row) => {
    if (row.note) return row.note
    if (row.type === 'open') return t('shifts.openingNote')
    return ''
  }

  const kpis = [
    {
      key: 'open',
      label: t('shifts.kpiOpenCash'),
      value: formatKHR(openingCash),
      sub: summarySource
        ? [formatTime(summarySource.openedAt), summarySource.cashierName].filter(Boolean).join(' · ') ||
          t('shifts.kpiShiftLabel')
        : t('shifts.kpiNoShift'),
      icon: Wallet,
      dark: true,
    },
    {
      key: 'cashSales',
      label: t('shifts.kpiCashSales'),
      value: formatKHR(cashSales),
      sub: t('shifts.kpiReceiptsCount', { count: salesCount }),
      icon: Banknote,
      dark: false,
    },
    {
      key: 'movements',
      label: t('shifts.kpiMovements'),
      value: formatKHR(netCashMovement),
      sub: t('shifts.kpiMovementsCount', {
        count: cashMovements.filter((m) => m.type === 'in' || m.type === 'out').length,
      }),
      icon: RefreshCw,
      dark: false,
    },
    {
      key: 'expected',
      label: t('shifts.kpiExpectedCash'),
      value: formatKHR(activeShift ? expectedCash : lastClosedShift?.countedCash || 0),
      sub: activeShift
        ? activeShift.registerName || t('shifts.kpiRegisterFallback')
        : t('shifts.kpiShiftClosed'),
      icon: Package,
      dark: false,
    },
  ]

  const columns = [
    { key: 'time', label: t('shifts.columns.time'), render: (row) => formatTime(row.time) },
    { key: 'label', label: t('shifts.columns.type'), render: getMovementTypeLabel },
    { key: 'note', label: t('shifts.columns.note'), render: getMovementNote },
    {
      key: 'amount',
      label: t('shifts.columns.amount'),
      render: (row) => (
        <span className="font-medium">
          {row.amount >= 0 ? `+${formatKHR(row.amount)}` : formatKHR(row.amount)}
        </span>
      ),
    },
    { key: 'actor', label: t('shifts.columns.actor') },
  ]

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map((card) => {
          const Icon = card.icon
          return (
            <Card key={card.key} dark={card.dark} className="p-5 flex flex-col justify-between gap-3">
              <div className="flex items-start justify-between gap-2">
                <span
                  className={
                    card.dark
                      ? 'text-xs sm:text-sm text-[var(--color-dark-text)]'
                      : 'text-xs sm:text-sm text-[var(--color-muted)]'
                  }
                >
                  {card.label}
                </span>
                <span
                  className={
                    card.dark
                      ? 'flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[var(--color-dark-hover)] text-[var(--color-lime)]'
                      : 'flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[var(--color-mint)] text-[var(--color-brand)]'
                  }
                >
                  <Icon className="h-4 w-4" strokeWidth={1.8} />
                </span>
              </div>
              <div>
                <p className="text-2xl sm:text-[28px] font-bold leading-tight">{card.value}</p>
                <p
                  className={
                    card.dark
                      ? 'mt-1.5 text-xs text-[var(--color-lime)]'
                      : 'mt-1.5 text-xs text-[var(--color-brand)]'
                  }
                >
                  {card.sub}
                </p>
              </div>
            </Card>
          )
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-xl font-bold text-[var(--color-ink)]">{t('shifts.movementsTitle')}</h3>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" disabled={!activeShift} onClick={onCashIn}>
            <Plus className="h-4 w-4" strokeWidth={1.8} />
            <span>{t('shifts.cashInBtn')}</span>
          </Button>
          <Button variant="outline" size="sm" disabled={!activeShift} onClick={onCashOut}>
            <Minus className="h-4 w-4" strokeWidth={1.8} />
            <span>{t('shifts.cashOutBtn')}</span>
          </Button>
        </div>
      </div>

      <Table
        columns={columns}
        data={pagedMovements}
        emptyTitle={t('shifts.emptyTitle')}
        emptyDescription={t('shifts.emptyDesc')}
      />

      {cashMovements.length > 0 ? (
        <Pagination
          page={safePage}
          totalPages={totalPages}
          totalItems={cashMovements.length}
          showingCount={pagedMovements.length}
          onPageChange={setPage}
          pageSize={pageSize}
          pageSizeOptions={[8, 15, 30]}
          onPageSizeChange={(nextSize) => {
            setPageSize(nextSize)
            setPage(1)
          }}
        />
      ) : null}

      {activeShift ? (
        <div className="flex items-center gap-3 rounded-[14px] border border-[var(--color-border)] bg-[var(--color-white)] px-5 py-4">
          <Clock className="h-5 w-5 text-[var(--color-brand)]" strokeWidth={1.8} />
          <div>
            <p className="text-sm font-bold text-[var(--color-ink)]">{t('shifts.activeBannerTitle')}</p>
            <p className="text-xs text-[var(--color-muted)]">
              {[
                t('shifts.activeBannerMeta', { id: activeShift.id }),
                activeShift.registerName,
                activeShift.cashierName,
              ]
                .filter(Boolean)
                .join(' · ')}
            </p>
          </div>
        </div>
      ) : lastClosedShift ? (
        <div className="flex items-center gap-3 rounded-[14px] border border-[var(--color-border)] bg-[var(--color-mint)] px-5 py-4">
          <Check className="h-5 w-5 text-[var(--color-brand)]" strokeWidth={1.8} />
          <div>
            <p className="text-sm font-bold text-[var(--color-ink)]">{t('shifts.closedBannerTitle')}</p>
            <p className="text-xs text-[var(--color-muted)]">
              {t('shifts.closedBannerCounted', { amount: formatKHR(lastClosedShift.countedCash) })}
            </p>
          </div>
        </div>
      ) : null}
    </div>
  )
}

export default ShiftSummary
