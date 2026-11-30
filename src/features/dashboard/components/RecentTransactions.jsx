import React from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, ChevronRight } from 'lucide-react'
import Card from '../../../components/ui/Card'
import Button from '../../../components/ui/Button'
import Badge from '../../../components/ui/Badge'
import { useCurrency } from '../../../hooks/useCurrency'
import { formatTime } from '../../../utils/formatDate'
import { PATHS } from '../../../router/paths'

const STATUS_META = {
  paid: { label: 'បានបង់', tone: 'mint' },
  held: { label: 'រង់ចាំ', tone: 'amber' },
  refunded: { label: 'បានសងប្រាក់', tone: 'red' },
}

const RecentTransactions = ({ transactions = [] }) => {
  const navigate = useNavigate()
  const { formatKHR } = useCurrency()

  return (
    <Card className="p-5">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-lg font-bold text-[var(--color-ink)]">ប្រតិបត្តិការថ្មីៗ</h3>
        <Button variant="outline" size="sm" onClick={() => navigate(PATHS.TRANSACTIONS)}>
          <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
          <span>មើលទាំងអស់</span>
        </Button>
      </div>

      <div className="mt-4 overflow-x-auto rounded-[12px] border border-[var(--color-border)]">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[var(--color-border)] bg-[var(--color-subtle)] text-xs font-medium text-[var(--color-muted)]">
              <th className="px-4 py-3 font-medium">វិក្កយបត្រ</th>
              <th className="px-4 py-3 font-medium">ម៉ោង</th>
              <th className="px-4 py-3 font-medium">អតិថិជន</th>
              <th className="px-4 py-3 font-medium">វិធីបង់ប្រាក់</th>
              <th className="px-4 py-3 font-medium">ចំនួនសរុប</th>
              <th className="px-4 py-3 font-medium">ស្ថានភាព</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--color-border)]">
            {transactions.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-10 text-center text-sm text-[var(--color-muted)]">
                  មិនទាន់មានប្រតិបត្តិការនៅឡើយទេ
                </td>
              </tr>
            ) : (
              transactions.slice(0, 5).map((tx) => {
                const status = STATUS_META[tx.status] || STATUS_META.paid
                return (
                  <tr
                    key={tx.id}
                    onClick={() => navigate(PATHS.TRANSACTIONS)}
                    className="hover:bg-[var(--color-subtle)]/60 cursor-pointer"
                  >
                    <td className="px-4 py-3 font-medium">#{tx.orderNumber || tx.id}</td>
                    <td className="px-4 py-3 text-[var(--color-muted)]">{formatTime(tx.createdAt)}</td>
                    <td className="px-4 py-3">{tx.customerName || 'ភ្ញៀវទូទៅ'}</td>
                    <td className="px-4 py-3">{tx.paymentMethodLabel || ''}</td>
                    <td className="px-4 py-3 font-medium">{formatKHR(tx.total)}</td>
                    <td className="px-4 py-3">
                      <Badge tone={status.tone}>{status.label}</Badge>
                    </td>
                    <td className="px-4 py-3 text-right text-[var(--color-muted)]">
                      <ChevronRight className="inline h-4 w-4" />
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>
    </Card>
  )
}

export default RecentTransactions
