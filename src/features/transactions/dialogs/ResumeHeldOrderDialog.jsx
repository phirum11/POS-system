import React from 'react'
import { Check, Clock } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Button from '../../../components/ui/Button'
import { useCurrency } from '../../../hooks/useCurrency'
import { useI18n } from '../../../i18n'

const ResumeHeldOrderDialog = ({ open, onClose, heldOrders = [], onResume }) => {
  const { formatKHR } = useCurrency()
  const { t } = useI18n()

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={t('transactions.heldDialog.title')}
      subtitle={t('transactions.heldDialog.subtitle')}
      footer={
        <Button variant="outline" onClick={onClose} className="w-full">
          {t('common.close')}
        </Button>
      }
    >
      {heldOrders.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-[14px] border border-[var(--color-border)] bg-[var(--color-subtle)] p-6 text-center">
          <Clock className="h-6 w-6 text-[var(--color-muted)]" />
          <p className="mt-2 text-sm text-[var(--color-muted)]">{t('transactions.heldDialog.empty')}</p>
        </div>
      ) : (
        <div className="space-y-2 max-h-64 overflow-y-auto">
          {heldOrders.map((order) => (
            <div
              key={order.id}
              className="flex items-center justify-between gap-3 rounded-[14px] border border-[var(--color-border)] p-3.5"
            >
              <div>
                <p className="text-sm font-semibold text-[var(--color-ink)]">
                  {t('common.receiptWithNumber', { number: order.orderNumber || order.id })}
                </p>
                <p className="text-xs text-[var(--color-muted)]">
                  {t('common.itemsCount', { count: order.items?.length || 0 })} · {formatKHR(order.total)}
                </p>
              </div>
              <Button variant="primary" size="sm" onClick={() => onResume?.(order.id)}>
                <Check className="h-4 w-4" />
                <span>{t('common.resume')}</span>
              </Button>
            </div>
          ))}
        </div>
      )}
    </Dialog>
  )
}

export default ResumeHeldOrderDialog
