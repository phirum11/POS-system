import React, { useMemo, useState } from 'react'
import { Download, Store } from 'lucide-react'
import Button from '../components/ui/Button'
import Select from '../components/ui/Select'
import ExportDialog from '../components/shared/ExportDialog'
import { DateRangeSelect, ReportsOverview } from '../features/reports'
import {
  buildDailySeries,
  buildTopProducts,
  DEFAULT_REPORT_RANGE,
  filterTransactionsByRange,
  REPORT_RANGES,
} from '../features/reports/reportRanges'
import { useApp } from '../store/contexts'
import { useI18n } from '../i18n'
import { downloadCsv } from '../utils/exportCsv'

const ReportsPage = () => {
  const { branches, transactions, notify } = useApp()
  const { language, t } = useI18n()
  const [range, setRange] = useState(DEFAULT_REPORT_RANGE)
  const [branchFilter, setBranchFilter] = useState('all')
  const [todayDate] = useState(() => new Date())
  const [exportOpen, setExportOpen] = useState(false)

  const summary = useMemo(() => {
    const paid = filterTransactionsByRange(transactions, range, todayDate).filter((tx) => {
      if (tx.status !== 'paid') return false
      if (branchFilter !== 'all' && tx.branchName !== branchFilter) return false
      return true
    })
    const netSales = paid.reduce((sum, tx) => sum + (Number(tx.total) || 0), 0)
    const receiptCount = paid.length
    const averageOrder = receiptCount > 0 ? Math.round(netSales / receiptCount) : 0
    const grossProfit = paid.reduce((sum, tx) => sum + (Number(tx.profit) || 0), 0)

    const paymentBreakdown = { khqr: 0, cash: 0, card: 0, split: 0 }
    if (receiptCount > 0) {
      for (const tx of paid) {
        if (paymentBreakdown[tx.paymentMethod] !== undefined) {
          paymentBreakdown[tx.paymentMethod] += 1
        }
      }
      for (const k of Object.keys(paymentBreakdown)) {
        paymentBreakdown[k] = Math.round((paymentBreakdown[k] / receiptCount) * 100)
      }
    }

    const dailySeries = buildDailySeries(transactions, range, language, todayDate)
    const topProducts = buildTopProducts(transactions, range, todayDate)

    return { netSales, receiptCount, averageOrder, grossProfit, paymentBreakdown, dailySeries, topProducts, paidTransactions: paid }
  }, [transactions, range, branchFilter, language, todayDate])

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[28px] sm:text-[32px] font-bold text-[var(--color-ink)]">
            {t('reports.title')}
          </h1>
          <p className="mt-1 text-sm text-[var(--color-muted)]">{t('reports.subtitle')}</p>
        </div>

        <Button variant="primary" onClick={() => setExportOpen(true)}>
          <Download className="h-4 w-4" strokeWidth={1.8} />
          <span>{t('reports.exportBtn')}</span>
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <DateRangeSelect value={range} onChange={setRange} />
        <Select
          aria-label={t('common.allBranches')}
          icon={Store}
          iconClassName="text-[var(--color-brand)]"
          value={branchFilter}
          onChange={(e) => setBranchFilter(e.target.value)}
          options={[
            { value: 'all', label: t('common.allBranches') },
            ...branches.map((b) => ({ value: b.name, label: b.name })),
          ]}
          containerClassName="w-auto min-w-[165px]"
        />
      </div>

      <ReportsOverview
        netSales={summary.netSales}
        receiptCount={summary.receiptCount}
        averageOrder={summary.averageOrder}
        grossProfit={summary.grossProfit}
        dailySeries={summary.dailySeries}
        paymentBreakdown={summary.paymentBreakdown}
        topProducts={summary.topProducts}
      />

      <ExportDialog
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        title={t('reports.exportTitle')}
        subtitle={t('reports.exportSubtitle')}
        countLabel={t('reports.exportRangeCount', { label: t(REPORT_RANGES[range].labelKey) })}
        onConfirm={() => {
          downloadCsv(
            `khmer-pos-report-${range}.csv`,
            ['Receipt', 'Created At', 'Customer', 'Branch', 'Method', 'Total (KHR)', 'Profit (KHR)'],
            summary.paidTransactions.map((tx) => [
              tx.orderNumber || tx.id,
              tx.createdAt || '',
              tx.customerName || '',
              tx.branchName || '',
              tx.paymentMethodLabel || tx.paymentMethod || '',
              tx.total ?? 0,
              tx.profit ?? 0,
            ]),
          )
          setExportOpen(false)
          notify(t('reports.exportedToast'))
        }}
      />
    </div>
  )
}

export default ReportsPage
