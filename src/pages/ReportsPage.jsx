import React, { useMemo, useState } from 'react'
import { Download } from 'lucide-react'
import Button from '../components/ui/Button'
import ExportDialog from '../components/shared/ExportDialog'
import { DateRangeSelect, ReportsOverview } from '../features/reports'
import { DEFAULT_REPORT_RANGE, filterTransactionsByRange, REPORT_RANGES } from '../features/reports/reportRanges'
import { useApp } from '../store/contexts'

const ReportsPage = () => {
  const { branch, transactions, notify } = useApp()
  const [range, setRange] = useState(DEFAULT_REPORT_RANGE)
  const [exportOpen, setExportOpen] = useState(false)

  const summary = useMemo(() => {
    const paid = filterTransactionsByRange(transactions, range).filter((t) => t.status === 'paid')
    const netSales = paid.reduce((sum, t) => sum + (Number(t.total) || 0), 0)
    const receiptCount = paid.length
    const averageOrder = receiptCount > 0 ? Math.round(netSales / receiptCount) : 0
    const grossProfit = paid.reduce((sum, t) => sum + (Number(t.profit) || 0), 0)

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
          <h1 className="text-[28px] sm:text-[32px] font-bold text-[var(--color-ink)]">របាយការណ៍លក់</h1>
          <p className="mt-1 text-sm text-[var(--color-muted)]">
            ពិនិត្យចំណូល ប្រាក់ចំណេញ និងវិធីសាស្ត្រទូទាត់ប្រាក់
          </p>
        </div>

        <Button variant="primary" onClick={() => setExportOpen(true)}>
          <Download className="h-4 w-4" strokeWidth={1.8} />
          <span>នាំចេញរបាយការណ៍</span>
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <DateRangeSelect value={range} onChange={setRange} />
        <Button variant="outline">
          {branch?.name || 'សាខាទាំងអស់'}
        </Button>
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
        title="នាំចេញរបាយការណ៍"
        subtitle="ទាញយករបាយការណ៍លក់ជាឯកសារ CSV"
        countLabel={`រយៈពេល៖ ${REPORT_RANGES[range].label}`}
        onConfirm={() => {
          setExportOpen(false)
          notify('បាននាំចេញរបាយការណ៍រួចរាល់')
        }}
      />
    </div>
  )
}

export default ReportsPage
