import React from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, ChevronRight } from 'lucide-react'
import Card from '../../../components/ui/Card'
import Button from '../../../components/ui/Button'
import Badge from '../../../components/ui/Badge'
import { useCurrency } from '../../../hooks/useCurrency'
import { useI18n } from '../../../i18n'
import { formatTime } from '../../../utils/formatDate'
import { PATHS } from '../../../router/paths'

const STATUS_META = {
  paid: { labelKey: 'txStatus.paid', tone: 'mint' },
  held: { labelKey: 'txStatus.held', tone: 'amber' },
  refunded: { labelKey: 'txStatus.refunded', tone: 'red' },
}

const RecentTransactions = ({ transactions = [] }) => {
  const navigate = useNavigate()
  const { formatKHR } = useCurrency()
  const { t } = useI18n()

  const getPaymentLabel = (tx) => {
    if (tx.paymentMethod === 'split') return t('paymentMethods.splitLabel')
    if (tx.paymentMethod && ['khqr', 'cash', 'card'].includes(tx.paymentMethod)) {
      return t(`paymentMethods.${tx.paymentMethod}`)
    }
    return tx.paymentMethodLabel || ''
  }

  return (
    <Card className="p-5">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-lg font-bold text-[var(--color-ink)]">{t('dashboard.recentTxTitle')}</h3>
        <Button variant="outline" size="sm" onClick={() => navigate(PATHS.TRANSACTIONS)}>
          <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
          <span>{t('dashboard.viewAll')}</span>
        </Button>
      </div>

      <div className="mt-4 overflow-x-auto rounded-[12px] border border-[var(--color-border)]">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[var(--color-border)] bg-[var(--color-subtle)] text-xs font-medium text-[var(--color-muted)]">
              <th className="px-4 py-3 font-medium">{t('transactions.columns.orderNumber')}</th>
              <th className="px-4 py-3 font-medium">{t('transactions.columns.time')}</th>
              <th className="px-4 py-3 font-medium">{t('transactions.columns.customer')}</th>
              <th className="px-4 py-3 font-medium">{t('transactions.columns.paymentMethod')}</th>
              <th className="px-4 py-3 font-medium">{t('transactions.columns.total')}</th>
              <th className="px-4 py-3 font-medium">{t('transactions.columns.status')}</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--color-border)]">
            {transactions.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-10 text-center text-sm text-[var(--color-muted)]">
                  {t('dashboard.recentTxEmpty')}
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
                    <td className="px-4 py-3">{tx.customerName || t('common.walkInCustomer')}</td>
                    <td className="px-4 py-3">{getPaymentLabel(tx)}</td>
                    <td className="px-4 py-3 font-medium">{formatKHR(tx.total)}</td>
                    <td className="px-4 py-3">
                      <Badge tone={status.tone}>{t(status.labelKey)}</Badge>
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
