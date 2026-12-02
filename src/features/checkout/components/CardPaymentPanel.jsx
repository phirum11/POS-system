import React, { useState } from 'react'
import { Check, CreditCard, RefreshCw } from 'lucide-react'
import Button from '../../../components/ui/Button'
import Badge from '../../../components/ui/Badge'
import { useI18n } from '../../../i18n'

const CardPaymentPanel = ({ total = 0, terminalName, onConfirm }) => {
  const { t } = useI18n()
  const [status, setStatus] = useState('ready')

  return (
    <div className="flex flex-col justify-between gap-10 pt-6">
      <div className="flex items-start gap-4 rounded-[16px] border border-[var(--color-border)] bg-[var(--color-subtle)] p-5">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[var(--color-white)] text-[var(--color-brand)] border border-[var(--color-border)]">
          <CreditCard className="h-5 w-5" strokeWidth={1.8} />
        </span>

        <div className="space-y-1.5">
          <h3 className="text-lg font-bold text-[var(--color-ink)]">
            {terminalName ?? t('checkout.cardTerminalDefault')}
          </h3>
          <p className="text-sm text-[var(--color-muted)]">{t('checkout.cardDesc')}</p>
          <Badge tone="mint">
            {status === 'retrying' ? t('checkout.cardRetrying') : t('checkout.cardReady')}
          </Badge>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <Button
          variant="primary"
          size="lg"
          disabled={total <= 0}
          onClick={() => onConfirm?.({ method: 'card', label: t('paymentMethods.card'), paidKHR: total })}
          className="flex-1"
        >
          <Check className="h-4 w-4" strokeWidth={2} />
          <span>{t('checkout.confirmPayment')}</span>
        </Button>

        <Button
          variant="outline"
          size="lg"
          onClick={() => setStatus((prev) => (prev === 'ready' ? 'retrying' : 'ready'))}
        >
          <RefreshCw className="h-4 w-4" strokeWidth={1.8} />
          <span>{t('checkout.retry')}</span>
        </Button>
      </div>
    </div>
  )
}

export default CardPaymentPanel
