import React, { useMemo, useState } from 'react'
import { Banknote, Check } from 'lucide-react'
import Input from '../../../components/ui/Input'
import Button from '../../../components/ui/Button'
import Tabs from '../../../components/ui/Tabs'
import { QUICK_CASH_KHR, QUICK_CASH_USD } from '../../../config/constants'
import { useCurrency } from '../../../hooks/useCurrency'
import { useI18n } from '../../../i18n'

const CURRENCIES = [
  { id: 'KHR', label: 'KHR' },
  { id: 'USD', label: 'USD' },
]

const CashPaymentPanel = ({ total = 0, onConfirm }) => {
  const { formatKHR, formatUSD, usdToKhr } = useCurrency()
  const { t } = useI18n()
  const [cashCurrency, setCashCurrency] = useState('KHR')
  const [receivedInput, setReceivedInput] = useState('')

  const receivedKHR = useMemo(() => {
    const val = Number(receivedInput) || 0
    return cashCurrency === 'USD' ? usdToKhr(val) : Math.round(val)
  }, [receivedInput, cashCurrency, usdToKhr])

  const changeKHR = Math.max(0, receivedKHR - total)
  const canConfirm = total > 0 && receivedKHR >= total

  const quickAmounts = useMemo(() => {
    if (cashCurrency === 'USD') {
      return QUICK_CASH_USD
    }
    const base = total > 0 ? [total, ...QUICK_CASH_KHR.filter((n) => n > total)] : QUICK_CASH_KHR
    return base.slice(0, 4)
  }, [cashCurrency, total])

  return (
    <div className="flex flex-col justify-between gap-6 pt-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-lg font-bold text-[var(--color-ink)]">{t('checkout.cashReceivedTitle')}</h3>
          <Tabs items={CURRENCIES} activeKey={cashCurrency} onChange={setCashCurrency} variant="soft" />
        </div>

        <Input
          icon={Banknote}
          type="number"
          min="0"
          step={cashCurrency === 'USD' ? '0.01' : '100'}
          value={receivedInput}
          onChange={(e) => setReceivedInput(e.target.value)}
          placeholder={cashCurrency === 'USD' ? '0.00 $' : '0 ៛'}
        />

        <div className="flex flex-wrap gap-2">
          {quickAmounts.map((amt) => {
            const label = cashCurrency === 'USD' ? `$${amt}` : formatKHR(amt)
            const active = Number(receivedInput) === amt
            return (
              <Button
                key={amt}
                variant={active ? 'mint' : 'outline'}
                size="sm"
                onClick={() => setReceivedInput(String(amt))}
              >
                {label}
              </Button>
            )
          })}
        </div>

        <div className="rounded-[14px] bg-[var(--color-mint)] px-5 py-4">
          <p className="text-xs font-medium text-[var(--color-brand)]">{t('checkout.cashChangeLabel')}</p>
          <p className="mt-1 text-2xl font-bold text-[var(--color-brand)]">{formatKHR(changeKHR)}</p>
          <p className="text-xs text-[var(--color-muted)]">{formatUSD(changeKHR)}</p>
        </div>

        <p className="text-xs text-[var(--color-muted)]">{t('checkout.cashVerifyHint')}</p>
      </div>

      <Button
        variant="primary"
        size="lg"
        disabled={!canConfirm}
        onClick={() =>
          onConfirm?.({
            method: 'cash',
            label: t('paymentMethods.cash'),
            paidKHR: receivedKHR,
            changeKHR,
          })
        }
        className="w-full"
      >
        <Check className="h-4 w-4" strokeWidth={2} />
        <span>{t('checkout.cashConfirmBtn')}</span>
      </Button>
    </div>
  )
}

export default CashPaymentPanel
