import React from 'react'
import { Check, Printer } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Button from '../../../components/ui/Button'

const PrintReceiptDialog = ({ open, onClose, receiptNumber, onPrint }) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="បោះពុម្ពបង្កាន់ដៃ"
      subtitle={receiptNumber ? `វិក្កយបត្រ #${receiptNumber}` : undefined}
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            បោះបង់
          </Button>
          <Button variant="primary" onClick={onPrint} className="flex-1">
            <Check className="h-4 w-4" strokeWidth={1.8} />
            <span>បោះពុម្ព</span>
          </Button>
        </>
      }
    >
      <div className="flex items-center gap-3 rounded-[14px] border border-[var(--color-border)] bg-[var(--color-subtle)] p-4 text-sm text-[var(--color-ink)]">
        <Printer className="h-4 w-4 text-[var(--color-brand)]" strokeWidth={1.8} />
        <span>បញ្ជូនបង្កាន់ដៃទៅកាន់ម៉ាស៊ីនបោះពុម្ព</span>
      </div>
    </Dialog>
  )
}

export default PrintReceiptDialog
