import React from 'react'
import { Check, Clock } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Button from '../../../components/ui/Button'
import { useCurrency } from '../../../hooks/useCurrency'

const ResumeHeldOrderDialog = ({ open, onClose, heldOrders = [], onResume }) => {
  const { formatKHR } = useCurrency()

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="បន្តវិក្កយបត្ររង់ចាំ"
      subtitle="ជ្រើសវិក្កយបត្រដែលបានរក្សាទុកដើម្បីបន្តលក់"
      footer={
        <Button variant="outline" onClick={onClose} className="w-full">
          បិទ
        </Button>
      }
    >
      {heldOrders.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-[14px] border border-[var(--color-border)] bg-[var(--color-subtle)] p-6 text-center">
          <Clock className="h-6 w-6 text-[var(--color-muted)]" />
          <p className="mt-2 text-sm text-[var(--color-muted)]">មិនមានវិក្កយបត្ររង់ចាំទេ</p>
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
                  វិក្កយបត្រ #{order.orderNumber || order.id}
                </p>
                <p className="text-xs text-[var(--color-muted)]">
                  {order.items?.length || 0} មុខ · {formatKHR(order.total)}
                </p>
              </div>
              <Button variant="primary" size="sm" onClick={() => onResume?.(order.id)}>
                <Check className="h-4 w-4" />
                <span>បន្ត</span>
              </Button>
            </div>
          ))}
        </div>
      )}
    </Dialog>
  )
}

export default ResumeHeldOrderDialog
