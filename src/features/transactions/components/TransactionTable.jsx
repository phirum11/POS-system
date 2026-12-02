import React from 'react'
import { ChevronRight } from 'lucide-react'
import Table from '../../../components/ui/Table'
import Badge from '../../../components/ui/Badge'
import { useCurrency } from '../../../hooks/useCurrency'
import { useI18n } from '../../../i18n'
import { formatTime } from '../../../utils/formatDate'

const STATUS_MAP = {
  paid: { labelKey: 'txStatus.paid', tone: 'mint' },
  held: { labelKey: 'txStatus.held', tone: 'amber' },
  refunded: { labelKey: 'txStatus.refunded', tone: 'red' },
}

const TransactionTable = ({ transactions = [], onSelect }) => {
  const { formatKHR } = useCurrency()
  const { t } = useI18n()

  const getPaymentLabel = (row) => {
    if (row.paymentMethod === 'split') return t('paymentMethods.splitLabel')
    if (row.paymentMethod && ['khqr', 'cash', 'card'].includes(row.paymentMethod)) {
      return t(`paymentMethods.${row.paymentMethod}`)
    }
    return row.paymentMethodLabel || ''
  }

  const columns = [
    {
      key: 'orderNumber',
      label: t('transactions.columns.orderNumber'),
      render: (row) => <span className="font-medium">#{row.orderNumber || row.id}</span>,
    },
    {
      key: 'createdAt',
      label: t('transactions.columns.time'),
      render: (row) => <span className="text-[var(--color-muted)]">{formatTime(row.createdAt)}</span>,
    },
    {
      key: 'customerName',
      label: t('transactions.columns.customer'),
      render: (row) => row.customerName || t('common.walkInCustomer'),
    },
    {
      key: 'paymentMethodLabel',
      label: t('transactions.columns.paymentMethod'),
      render: getPaymentLabel,
    },
    {
      key: 'total',
      label: t('transactions.columns.total'),
      render: (row) => <span className="font-medium">{formatKHR(row.total)}</span>,
    },
    {
      key: 'status',
      label: t('transactions.columns.status'),
      render: (row) => {
        const meta = STATUS_MAP[row.status] || STATUS_MAP.paid
        return <Badge tone={meta.tone}>{t(meta.labelKey)}</Badge>
      },
    },
    {
      key: 'cashierName',
      label: t('transactions.columns.cashier'),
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
      emptyTitle={t('transactions.emptyTitle')}
      emptyDescription={t('transactions.emptyDesc')}
    />
  )
}

export default TransactionTable
