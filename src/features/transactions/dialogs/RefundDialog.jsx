import React, { useState } from 'react'
import { Banknote, Check, FileText, QrCode } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Input from '../../../components/ui/Input'
import Button from '../../../components/ui/Button'
import { useCurrency } from '../../../hooks/useCurrency'
import { useI18n } from '../../../i18n'

const RefundDialog = ({ open, onClose, transaction, onConfirmRefund }) => {
  const { formatKHR } = useCurrency()
  const { t } = useI18n()
  const [reason, setReason] = useState('')

  if (!transaction) return null

  const paymentLabel =
    transaction.paymentMethod === 'split'
      ? t('paymentMethods.splitLabel')
      : transaction.paymentMethod && ['khqr', 'cash', 'card'].includes(transaction.paymentMethod)
        ? t(`paymentMethods.${transaction.paymentMethod}`)
        : transaction.paymentMethodLabel

  const handleSubmit = (e) => {
    e.preventDefault()
    onConfirmRefund?.(transaction.id, { reason: reason.trim() })
    setReason('')
    onClose?.()
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={t('transactions.refundDialog.title')}
      subtitle={t('transactions.refundDialog.subtitle', {
        number: transaction.orderNumber || transaction.id,
      })}
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            {t('common.cancel')}
          </Button>
          <Button type="submit" form="refund-form" variant="primary" className="flex-1">
            <Check className="h-4 w-4" strokeWidth={1.8} />
            <span>{t('transactions.refundDialog.confirm')}</span>
          </Button>
        </>
      }
    >
      <form id="refund-form" onSubmit={handleSubmit} className="space-y-3">
        <Input
          label={t('transactions.refundDialog.amountLabel')}
          icon={Banknote}
          readOnly
          value={formatKHR(transaction.total)}
        />
        <Input
          label={t('transactions.refundDialog.reasonLabel')}
          icon={FileText}
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder={t('transactions.refundDialog.reasonPlaceholder')}
        />
        <Input
          label={t('transactions.refundDialog.methodLabel')}
          icon={QrCode}
          readOnly
          value={
            paymentLabel
              ? t('transactions.refundDialog.methodValuePrefix', { method: paymentLabel })
              : t('transactions.refundDialog.methodValueDefault')
          }
        />
      </form>
    </Dialog>
  )
}

export default RefundDialog
