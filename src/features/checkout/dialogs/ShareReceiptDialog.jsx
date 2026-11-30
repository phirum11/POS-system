import React from 'react'
import { Check, Share } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Button from '../../../components/ui/Button'

const ShareReceiptDialog = ({ open, onClose, receiptNumber, onShare }) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="ចែករំលែកបង្កាន់ដៃ"
      subtitle={receiptNumber ? `វិក្កយបត្រ #${receiptNumber}` : undefined}
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            បោះបង់
          </Button>
          <Button variant="primary" onClick={onShare} className="flex-1">
            <Check className="h-4 w-4" strokeWidth={1.8} />
            <span>ចែករំលែក</span>
          </Button>
        </>
      }
    >
      <div className="flex items-center gap-3 rounded-[14px] border border-[var(--color-border)] bg-[var(--color-subtle)] p-4 text-sm text-[var(--color-ink)]">
        <Share className="h-4 w-4 text-[var(--color-brand)]" strokeWidth={1.8} />
        <span>បង្កើតតំណភ្ជាប់ ឬរូបភាពបង្កាន់ដៃសម្រាប់ផ្ញើជូនអតិថិជន</span>
      </div>
    </Dialog>
  )
}

export default ShareReceiptDialog
