import React from 'react'
import { ChevronRight } from 'lucide-react'
import Table from '../../../components/ui/Table'
import Badge from '../../../components/ui/Badge'
import { useCurrency } from '../../../hooks/useCurrency'
import { formatTime } from '../../../utils/formatDate'

const STATUS_MAP = {
  paid: { label: 'បានបង់', tone: 'mint' },
  held: { label: 'រង់ចាំ', tone: 'amber' },
  refunded: { label: 'បានសងប្រាក់', tone: 'red' },
}

const TransactionTable = ({ transactions = [], onSelect }) => {
  const { formatKHR } = useCurrency()

  const columns = [
    {
      key: 'orderNumber',
      label: 'វិក្កយបត្រ',
      render: (row) => <span className="font-medium">#{row.orderNumber || row.id}</span>,
    },
    {
      key: 'createdAt',
      label: 'ម៉ោង',
      render: (row) => <span className="text-[var(--color-muted)]">{formatTime(row.createdAt)}</span>,
    },
    {
      key: 'customerName',
      label: 'អតិថិជន',
      render: (row) => row.customerName || 'ភ្ញៀវទូទៅ',
    },
    {
      key: 'paymentMethodLabel',
      label: 'វិធីបង់ប្រាក់',
      render: (row) => row.paymentMethodLabel || '',
    },
    {
      key: 'total',
      label: 'ចំនួនសរុប',
      render: (row) => <span className="font-medium">{formatKHR(row.total)}</span>,
    },
    {
      key: 'status',
      label: 'ស្ថានភាព',
      render: (row) => {
        const meta = STATUS_MAP[row.status] || STATUS_MAP.paid
        return <Badge tone={meta.tone}>{meta.label}</Badge>
      },
    },
    {
      key: 'cashierName',
      label: 'អ្នកគិតលុយ',
      render: (row) => (
        <div className="flex items-center justify-between gap-2">
          <span>{row.cashierName || ''}</span>
          <ChevronRight className="h-4 w-4 text-[var(--color-muted)]" />
        </div>
      ),
    },
  ]

  return (
    <Table
      columns={columns}
      data={transactions}
      onRowClick={onSelect}
      emptyTitle="មិនទាន់មានប្រតិបត្តិការ"
      emptyDescription="រាល់ការទូទាត់ និងវិក្កយបត្ររង់ចាំនឹងបង្ហាញនៅទីនេះ"
    />
  )
}

export default TransactionTable
