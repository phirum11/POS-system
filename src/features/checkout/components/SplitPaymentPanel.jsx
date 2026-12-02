import React, { useState } from 'react'
import { Banknote, Check, QrCode } from 'lucide-react'
import Input from '../../../components/ui/Input'
import Button from '../../../components/ui/Button'
import { useCurrency } from '../../../hooks/useCurrency'
import { useI18n } from '../../../i18n'

const SplitPaymentPanel = ({ total = 0, onConfirm }) => {
  const { formatKHR } = useCurrency()
  const { t } = useI18n()
  const [cashAmount, setCashAmount] = useState('')
  const [khqrAmount, setKhqrAmount] = useState('')

  const cashVal = Math.max(0, Number(cashAmount) || 0)
  const khqrVal = Math.max(0, Number(khqrAmount) || 0)
  const remaining = Math.max(0, total - (cashVal + khqrVal))
  const canConfirm = total > 0 && remaining === 0

  return (
    <div className="flex flex-col justify-between gap-8 pt-6">
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-[var(--color-ink)]">{t('checkout.splitTitle')}</h3>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-[14px] border border-[var(--color-border)] bg-[var(--color-subtle)] p-4">
          <div className="flex items-center gap-2.5 text-sm font-medium text-[var(--color-ink)]">
            <Banknote className="h-5 w-5 text-[var(--color-brand)]" strokeWidth={1.8} />
            <span>{t('paymentMethods.cash')}</span>
          </div>
          <Input
            type="number"
            min="0"
            value={cashAmount}
            onChange={(e) => setCashAmount(e.target.value)}
            placeholder="0 ៛"
            containerClassName="sm:w-56"
          />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-[14px] border border-[var(--color-border)] bg-[var(--color-subtle)] p-4">
          <div className="flex items-center gap-2.5 text-sm font-medium text-[var(--color-ink)]">
            <QrCode className="h-5 w-5 text-[var(--color-brand)]" strokeWidth={1.8} />
            <span>KHQR</span>
          </div>
          <Input
            type="number"
            min="0"
            value={khqrAmount}
            onChange={(e) => setKhqrAmount(e.target.value)}
            placeholder="0 ៛"
            containerClassName="sm:w-56"
          />
        </div>

        <p className="text-sm font-medium text-[var(--color-brand)]">
          {t('checkout.splitRemaining', { amount: formatKHR(remaining) })}
        </p>
      </div>

      <Button
        variant="primary"
        size="lg"
        disabled={!canConfirm}
        onClick={() =>
          onConfirm?.({
            method: 'split',
            label: t('paymentMethods.splitLabel'),
            paidKHR: cashVal + khqrVal,
            split: { cashKHR: cashVal, khqrKHR: khqrVal },
          })
        }
        className="w-full"
      >
        <Check className="h-4 w-4" strokeWidth={2} />
        <span>{t('checkout.splitConfirmBtn')}</span>
      </Button>
    </div>
  )
}

export default SplitPaymentPanel
