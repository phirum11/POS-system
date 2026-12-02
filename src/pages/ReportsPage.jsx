import React, { useMemo, useState } from 'react'
import { Download } from 'lucide-react'
import Button from '../components/ui/Button'
import ExportDialog from '../components/shared/ExportDialog'
import { DateRangeSelect, ReportsOverview } from '../features/reports'
import { DEFAULT_REPORT_RANGE, filterTransactionsByRange, REPORT_RANGES } from '../features/reports/reportRanges'
import { useApp } from '../store/contexts'
import { useI18n } from '../i18n'

const ReportsPage = () => {
  const { branch, transactions, notify } = useApp()
  const { t } = useI18n()
  const [range, setRange] = useState(DEFAULT_REPORT_RANGE)
  const [exportOpen, setExportOpen] = useState(false)

  const summary = useMemo(() => {
    const paid = filterTransactionsByRange(transactions, range).filter((tx) => tx.status === 'paid')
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

    return { netSales, receiptCount, averageOrder, grossProfit, paymentBreakdown }
  }, [transactions, range])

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
        <Button variant="outline">{branch?.name || t('common.allBranches')}</Button>
      </div>

      <ReportsOverview
        netSales={summary.netSales}
        receiptCount={summary.receiptCount}
        averageOrder={summary.averageOrder}
        grossProfit={summary.grossProfit}
        paymentBreakdown={summary.paymentBreakdown}
      />

      <ExportDialog
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        title={t('reports.exportTitle')}
        subtitle={t('reports.exportSubtitle')}
        countLabel={t('reports.exportRangeCount', { label: t(REPORT_RANGES[range].labelKey) })}
        onConfirm={() => {
          setExportOpen(false)
          notify(t('reports.exportedToast'))
        }}
      />
    </div>
  )
}

export default ReportsPage
