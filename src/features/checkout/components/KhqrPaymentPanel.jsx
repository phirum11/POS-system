import React from 'react'
import { Check, QrCode, TriangleAlert } from 'lucide-react'
import Button from '../../../components/ui/Button'
import Badge from '../../../components/ui/Badge'
import { useCurrency } from '../../../hooks/useCurrency'
import { useI18n } from '../../../i18n'

const KhqrPaymentPanel = ({ total = 0, qrValue = '', onConfirm, onReportUnconfirmed }) => {
  const { formatKHR, formatUSD } = useCurrency()
  const { t } = useI18n()

  return (
    <div className="flex flex-col justify-between gap-8 pt-6">
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
        <div className="w-[172px] shrink-0 overflow-hidden rounded-[14px] border border-[var(--color-border)] bg-[var(--color-white)]">
          <div className="bg-[#a83232] py-2 text-center text-xs font-bold tracking-wider text-white">
            KHQR
          </div>
          <div className="flex h-[156px] flex-col items-center justify-center p-4 text-[var(--color-ink)]">
            {qrValue ? (
              <img src={qrValue} alt="KHQR" className="h-full w-full object-contain" />
            ) : (
              <QrCode className="h-28 w-28" strokeWidth={1.4} />
            )}
          </div>
        </div>

        <div className="space-y-2 text-center sm:text-left">
          <h3 className="text-xl font-bold text-[var(--color-ink)]">{t('checkout.khqrTitle')}</h3>
          <p className="text-sm text-[var(--color-muted)]">{t('checkout.khqrDesc')}</p>
          <p className="pt-2 text-3xl font-bold text-[var(--color-brand)]">{formatKHR(total)}</p>
          <p className="text-sm text-[var(--color-muted)]">{formatUSD(total)}</p>
          <div className="pt-1">
            <Badge tone="amber">{t('checkout.khqrPending')}</Badge>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-4">
        <Button
          variant="primary"
          size="lg"
          disabled={total <= 0}
          onClick={() => onConfirm?.({ method: 'khqr', label: 'KHQR', paidKHR: total })}
          className="flex-1"
        >
          <Check className="h-4 w-4" strokeWidth={2} />
          <span>{t('checkout.confirmPayment')}</span>
        </Button>

        <Button variant="outline" size="lg" onClick={onReportUnconfirmed}>
          <TriangleAlert className="h-4 w-4" strokeWidth={1.8} />
          <span>{t('checkout.paymentFailedBtn')}</span>
        </Button>
      </div>
    </div>
  )
}

export default KhqrPaymentPanel
