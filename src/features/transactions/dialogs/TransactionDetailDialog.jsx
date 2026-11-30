import React from 'react'
import { Check, QrCode, ShoppingBag, User } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Input from '../../../components/ui/Input'
import Button from '../../../components/ui/Button'
import { useCurrency } from '../../../hooks/useCurrency'
import { formatKhmerDate, formatTime } from '../../../utils/formatDate'

const TransactionDetailDialog = ({ open, onClose, transaction, onRequestRefund, onResumeHeld }) => {
  const { formatKHR } = useCurrency()
  if (!transaction) return null

  const isHeld = transaction.status === 'held'
  const itemsText =
    transaction.items?.map((i) => `${i.name} × ${i.quantity}`).join(', ') || ''

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={`វិក្កយបត្រ #${transaction.orderNumber || transaction.id}`}
      subtitle={`${formatKhmerDate(transaction.createdAt)} · ${formatTime(transaction.createdAt)} · ${transaction.customerName || 'ភ្ញៀវទូទៅ'}`}
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            បោះបង់
          </Button>
          {isHeld ? (
            <Button variant="primary" onClick={() => onResumeHeld?.(transaction)} className="flex-1">
              <Check className="h-4 w-4" strokeWidth={1.8} />
              <span>បន្តលក់វិក្កយបត្រ</span>
            </Button>
          ) : (
            <Button
              variant="primary"
              disabled={transaction.status === 'refunded'}
              onClick={() => onRequestRefund?.(transaction)}
              className="flex-1"
            >
              <Check className="h-4 w-4" strokeWidth={1.8} />
              <span>សងប្រាក់</span>
            </Button>
          )}
        </>
      }
    >
      <Input
        label="ការទូទាត់"
        icon={QrCode}
        readOnly
        value={[formatKHR(transaction.total), transaction.paymentMethodLabel].filter(Boolean).join(' · ')}
      />
      <Input label="ផលិតផល" icon={ShoppingBag} readOnly value={itemsText} />
      <Input
        label="អ្នកគិតលុយ"
        icon={User}
        readOnly
        value={[transaction.cashierName, transaction.registerName].filter(Boolean).join(' · ')}
      />
    </Dialog>
  )
}

export default TransactionDetailDialog
