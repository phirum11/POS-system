import React from 'react'
import { Check, QrCode, ShoppingBag, User } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Input from '../../../components/ui/Input'
import Button from '../../../components/ui/Button'
import { useCurrency } from '../../../hooks/useCurrency'
import { useI18n } from '../../../i18n'
import { formatKhmerDate, formatTime } from '../../../utils/formatDate'

const TransactionDetailDialog = ({ open, onClose, transaction, onRequestRefund, onResumeHeld }) => {
  const { formatKHR } = useCurrency()
  const { language, t } = useI18n()
  if (!transaction) return null

  const isHeld = transaction.status === 'held'
  const itemsText =
    transaction.items?.map((i) => `${i.name} × ${i.quantity}`).join(', ') || ''
  const paymentLabel =
    transaction.paymentMethod === 'split'
      ? t('paymentMethods.splitLabel')
      : transaction.paymentMethod && ['khqr', 'cash', 'card'].includes(transaction.paymentMethod)
        ? t(`paymentMethods.${transaction.paymentMethod}`)
        : transaction.paymentMethodLabel

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={t('common.receiptWithNumber', { number: transaction.orderNumber || transaction.id })}
      subtitle={`${formatKhmerDate(transaction.createdAt, language)} · ${formatTime(transaction.createdAt)} · ${transaction.customerName || t('common.walkInCustomer')}`}
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            {t('common.cancel')}
          </Button>
          {isHeld ? (
            <Button variant="primary" onClick={() => onResumeHeld?.(transaction)} className="flex-1">
              <Check className="h-4 w-4" strokeWidth={1.8} />
              <span>{t('transactions.detailDialog.resumeBtn')}</span>
            </Button>
          ) : (
            <Button
              variant="primary"
              disabled={transaction.status === 'refunded'}
              onClick={() => onRequestRefund?.(transaction)}
              className="flex-1"
            >
              <Check className="h-4 w-4" strokeWidth={1.8} />
              <span>{t('transactions.detailDialog.refundBtn')}</span>
            </Button>
          )}
        </>
      }
    >
      <Input
        label={t('transactions.detailDialog.paymentLabel')}
        icon={QrCode}
        readOnly
        value={[formatKHR(transaction.total), paymentLabel].filter(Boolean).join(' · ')}
      />
      <Input label={t('transactions.detailDialog.productsLabel')} icon={ShoppingBag} readOnly value={itemsText} />
      <Input
        label={t('transactions.detailDialog.cashierLabel')}
        icon={User}
        readOnly
        value={[transaction.cashierName, transaction.registerName].filter(Boolean).join(' · ')}
      />
    </Dialog>
  )
}

export default TransactionDetailDialog
