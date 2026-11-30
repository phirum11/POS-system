import React from 'react'
import { Banknote, Check, Clock, Minus, Package, Plus, RefreshCw, Wallet } from 'lucide-react'
import Card from '../../../components/ui/Card'
import Button from '../../../components/ui/Button'
import Table from '../../../components/ui/Table'
import { useCurrency } from '../../../hooks/useCurrency'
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

  const summarySource = activeShift || lastClosedShift
  const openingCash = summarySource?.openingCash || 0
  const cashSales = summarySource?.cashSales || 0
  const salesCount = summarySource?.cashSalesCount || 0

  const kpis = [
    {
      key: 'open',
      label: 'សាច់ប្រាក់ពេលបើកវេន',
      value: formatKHR(openingCash),
      sub: summarySource
        ? [formatTime(summarySource.openedAt), summarySource.cashierName].filter(Boolean).join(' · ') || 'វេន'
        : 'មិនទាន់មានវេន',
      icon: Wallet,
      dark: true,
    },
    {
      key: 'cashSales',
      label: 'លក់ជាសាច់ប្រាក់',
      value: formatKHR(cashSales),
      sub: `វិក្កយបត្រ ${salesCount}`,
      icon: Banknote,
      dark: false,
    },
    {
      key: 'movements',
      label: 'ប្រាក់ចូល / ចេញ',
      value: formatKHR(netCashMovement),
      sub: `ប្រតិបត្តិការ ${cashMovements.filter((m) => m.type === 'in' || m.type === 'out').length}`,
      icon: RefreshCw,
      dark: false,
    },
    {
      key: 'expected',
      label: 'សាច់ប្រាក់រំពឹងទុក',
      value: formatKHR(activeShift ? expectedCash : lastClosedShift?.countedCash || 0),
      sub: activeShift ? activeShift.registerName || 'ថតលុយ' : 'វេនបានបិទ',
      icon: Package,
      dark: false,
    },
  ]

  const columns = [
    { key: 'time', label: 'ម៉ោង', render: (row) => formatTime(row.time) },
    { key: 'label', label: 'ប្រភេទ' },
    { key: 'note', label: 'កំណត់សម្គាល់', render: (row) => row.note || '' },
    {
      key: 'amount',
      label: 'ចំនួន',
      render: (row) => (
        <span className="font-medium">
          {row.amount >= 0 ? `+${formatKHR(row.amount)}` : formatKHR(row.amount)}
        </span>
      ),
    },
    { key: 'actor', label: 'អ្នកអនុវត្ត' },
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
        <h3 className="text-xl font-bold text-[var(--color-ink)]">ចលនាសាច់ប្រាក់</h3>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" disabled={!activeShift} onClick={onCashIn}>
            <Plus className="h-4 w-4" strokeWidth={1.8} />
            <span>ប្រាក់ចូល</span>
          </Button>
          <Button variant="outline" size="sm" disabled={!activeShift} onClick={onCashOut}>
            <Minus className="h-4 w-4" strokeWidth={1.8} />
            <span>ប្រាក់ចេញ</span>
          </Button>
        </div>
      </div>

      <Table
        columns={columns}
        data={cashMovements}
        emptyTitle="មិនទាន់មានចលនាសាច់ប្រាក់"
        emptyDescription="ចលនាបើកវេន ប្រាក់ចូល និងប្រាក់ចេញនឹងបង្ហាញនៅទីនេះ"
      />

      {activeShift ? (
        <div className="flex items-center gap-3 rounded-[14px] border border-[var(--color-border)] bg-[var(--color-white)] px-5 py-4">
          <Clock className="h-5 w-5 text-[var(--color-brand)]" strokeWidth={1.8} />
          <div>
            <p className="text-sm font-bold text-[var(--color-ink)]">វេនកំពុងបើក</p>
            <p className="text-xs text-[var(--color-muted)]">
              {[`វេន #${activeShift.id}`, activeShift.registerName, activeShift.cashierName]
                .filter(Boolean)
                .join(' · ')}
            </p>
          </div>
        </div>
      ) : lastClosedShift ? (
        <div className="flex items-center gap-3 rounded-[14px] border border-[var(--color-border)] bg-[var(--color-mint)] px-5 py-4">
          <Check className="h-5 w-5 text-[var(--color-brand)]" strokeWidth={1.8} />
          <div>
            <p className="text-sm font-bold text-[var(--color-ink)]">វេនបានបិទ</p>
            <p className="text-xs text-[var(--color-muted)]">
              ប្រាក់រាប់បាន {formatKHR(lastClosedShift.countedCash)}
            </p>
          </div>
        </div>
      ) : null}
    </div>
  )
}

export default ShiftSummary
