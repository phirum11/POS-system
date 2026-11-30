import React, { useState } from 'react'
import { Check, CreditCard, RefreshCw } from 'lucide-react'
import Button from '../../../components/ui/Button'
import Badge from '../../../components/ui/Badge'

const CardPaymentPanel = ({ total = 0, terminalName = 'ម៉ាស៊ីនកាត', onConfirm }) => {
  const [status, setStatus] = useState('ready')

  return (
    <div className="flex flex-col justify-between gap-10 pt-6">
      <div className="flex items-start gap-4 rounded-[16px] border border-[var(--color-border)] bg-[var(--color-subtle)] p-5">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[var(--color-white)] text-[var(--color-brand)] border border-[var(--color-border)]">
          <CreditCard className="h-5 w-5" strokeWidth={1.8} />
        </span>

        <div className="space-y-1.5">
          <h3 className="text-lg font-bold text-[var(--color-ink)]">{terminalName}</h3>
          <p className="text-sm text-[var(--color-muted)]">បញ្ចូល ឬប៉ះកាតលើម៉ាស៊ីន។</p>
          <Badge tone="mint">
            {status === 'retrying' ? 'កំពុងភ្ជាប់ម្តងទៀត...' : 'ត្រៀមទទួលប្រាក់'}
          </Badge>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <Button
          variant="primary"
          size="lg"
          disabled={total <= 0}
          onClick={() => onConfirm?.({ method: 'card', label: 'កាត', paidKHR: total })}
          className="flex-1"
        >
          <Check className="h-4 w-4" strokeWidth={2} />
          <span>បញ្ជាក់ការទូទាត់</span>
        </Button>

        <Button
          variant="outline"
          size="lg"
          onClick={() => setStatus((prev) => (prev === 'ready' ? 'retrying' : 'ready'))}
        >
          <RefreshCw className="h-4 w-4" strokeWidth={1.8} />
          <span>សាកល្បងម្តងទៀត</span>
        </Button>
      </div>
    </div>
  )
}

export default CardPaymentPanel
