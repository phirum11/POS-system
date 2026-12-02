import React, { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Store } from 'lucide-react'
import Button from '../components/ui/Button'
import {
  ActionRequiredCard,
  DailySalesChart,
  KpiGrid,
  RecentTransactions,
} from '../features/dashboard'
import { DateRangeSelect } from '../features/reports'
import {
  buildDailySeries,
  DEFAULT_REPORT_RANGE,
  filterTransactionsByRange,
} from '../features/reports/reportRanges'
import { useApp, useCart, useShift } from '../store/contexts'
import { useI18n } from '../i18n'
import { formatKhmerDate } from '../utils/formatDate'
import { PATHS } from '../router/paths'

const DashboardPage = () => {
  const navigate = useNavigate()
  const { branch, transactions, inventory } = useApp()
  const { heldOrders } = useCart()
  const { activeShift } = useShift()
  const { language, t } = useI18n()

  const [range, setRange] = useState(DEFAULT_REPORT_RANGE)
  const [todayDate] = useState(() => new Date())
  const rangedTransactions = useMemo(
    () => filterTransactionsByRange(transactions, range, todayDate),
    [transactions, range, todayDate],
  )
  const dailySeries = useMemo(
    () => buildDailySeries(transactions, range, language, todayDate),
    [transactions, range, language, todayDate],
  )

  const metrics = useMemo(() => {
    const paid = rangedTransactions.filter((tx) => tx.status === 'paid')
    const netSales = paid.reduce((sum, tx) => sum + (Number(tx.total) || 0), 0)
    const receiptCount = paid.length
    const averageOrder = receiptCount > 0 ? Math.round(netSales / receiptCount) : 0
    const grossProfit = paid.reduce((sum, tx) => sum + (Number(tx.profit) || 0), 0)
    return { netSales, receiptCount, averageOrder, grossProfit }
  }, [rangedTransactions])

  const lowStockCount = useMemo(
    () => inventory.filter((item) => (Number(item.quantity) || 0) <= (Number(item.minQuantity) || 5)).length,
    [inventory],
  )

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[28px] sm:text-[32px] font-bold text-[var(--color-ink)] leading-tight">
            {t('dashboard.title')}
          </h1>
          <p className="mt-1 text-sm text-[var(--color-muted)]">
            {[formatKhmerDate(todayDate, language), branch?.name].filter(Boolean).join(' · ')}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <DateRangeSelect value={range} onChange={setRange} />
          <Button variant="primary" onClick={() => navigate(PATHS.REGISTER)}>
            <Store className="h-4 w-4" strokeWidth={1.8} />
            <span>{t('dashboard.startSale')}</span>
          </Button>
        </div>
      </div>

      <KpiGrid
        netSales={metrics.netSales}
        receiptCount={metrics.receiptCount}
        averageOrder={metrics.averageOrder}
        grossProfit={metrics.grossProfit}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-7">
          <DailySalesChart points={dailySeries} />
        </div>
        <div className="lg:col-span-5">
          <ActionRequiredCard
            lowStockCount={lowStockCount}
            heldOrdersCount={heldOrders.length}
            activeShift={activeShift}
          />
        </div>
      </div>

      <RecentTransactions transactions={rangedTransactions} />
    </div>
  )
}

export default DashboardPage
