import React, { useState } from 'react'
import { Banknote, Check, FileText, QrCode } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Input from '../../../components/ui/Input'
import Button from '../../../components/ui/Button'
import { useCurrency } from '../../../hooks/useCurrency'

const RefundDialog = ({ open, onClose, transaction, onConfirmRefund }) => {
  const { formatKHR } = useCurrency()
  const [reason, setReason] = useState('')

  if (!transaction) return null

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
      title="សងប្រាក់វិក្កយបត្រ"
      subtitle={`វិក្កយបត្រ #${transaction.orderNumber || transaction.id} · ការសងបានកត់ត្រាក្នុងប្រវត្តិ`}
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            បោះបង់
          </Button>
          <Button type="submit" form="refund-form" variant="primary" className="flex-1">
            <Check className="h-4 w-4" strokeWidth={1.8} />
            <span>បញ្ជាក់សងប្រាក់</span>
          </Button>
        </>
      }
    >
      <form id="refund-form" onSubmit={handleSubmit} className="space-y-3">
        <Input label="ចំនួនសងប្រាក់" icon={Banknote} readOnly value={formatKHR(transaction.total)} />
        <Input
          label="មូលហេតុ"
          icon={FileText}
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="បញ្ជាក់មូលហេតុនៃការសងប្រាក់"
        />
        <Input
          label="វិធីសង"
          icon={QrCode}
          readOnly
          value={
            transaction.paymentMethodLabel
              ? `វិធីបង់ដើម · ${transaction.paymentMethodLabel}`
              : 'វិធីបង់ដើម'
          }
        />
      </form>
    </Dialog>
  )
}

export default RefundDialog
