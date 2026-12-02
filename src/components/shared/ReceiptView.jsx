import React from 'react'
import { useApp } from '../../store/contexts'
import { useCurrency } from '../../hooks/useCurrency'
import { useI18n } from '../../i18n'

const ReceiptView = ({ receipt }) => {
  const { settings, branch, registerLabel } = useApp()
  const { formatKHR, formatUSD } = useCurrency()
  const { t } = useI18n()

  const items = receipt?.items || []
  const subtotal = Number(receipt?.subtotal) || 0
  const discount = Number(receipt?.discountAmount) || 0
  const total = Number(receipt?.total) || 0
  const receiptId = receipt?.orderNumber || receipt?.id || ''
  const storeName = settings?.storeInfo?.name || t('common.appName')
  const locationMeta = [branch?.name, registerLabel].filter(Boolean).join(' · ')

  return (
    <div className="rounded-[18px] border border-[var(--color-border)] bg-[var(--color-white)] p-6">
      <div className="text-center border-b border-[var(--color-border)] pb-4">
        <h3 className="text-xl font-bold text-[var(--color-ink)]">{storeName}</h3>
        {locationMeta ? <p className="mt-1 text-xs text-[var(--color-muted)]">{locationMeta}</p> : null}
        <p className="mt-2 text-sm font-medium text-[var(--color-brand)]">
          {receiptId ? t('receipt.receiptHeader', { number: receiptId }) : t('receipt.receiptFallback')}
        </p>
      </div>

      <div className="divide-y divide-[var(--color-border)] py-3 text-sm">
        {items.length === 0 ? (
          <p className="py-6 text-center text-xs text-[var(--color-muted)]">{t('receipt.emptyItems')}</p>
        ) : (
          items.map((item) => (
            <div key={item.lineKey || item.productId} className="flex items-center justify-between py-2.5">
              <span className="text-[var(--color-ink)]">
                {item.quantity} × {item.name}
              </span>
              <span className="font-medium text-[var(--color-ink)]">
                {formatKHR(item.price * item.quantity)}
              </span>
            </div>
          ))
        )}
      </div>

      <div className="border-t border-[var(--color-border)] pt-4 space-y-2 text-sm">
        <div className="flex items-center justify-between text-[var(--color-muted)]">
          <span>{t('register.subtotal')}</span>
          <span>{formatKHR(subtotal)}</span>
        </div>
        <div className="flex items-center justify-between text-[var(--color-muted)]">
          <span>{t('register.discount')}</span>
          <span className="text-[var(--color-brand)]">− {formatKHR(discount)}</span>
        </div>
        <div className="flex items-baseline justify-between pt-2 border-t border-[var(--color-border)]">
          <span className="text-base font-bold text-[var(--color-ink)]">{t('register.totalPay')}</span>
          <div className="text-right">
            <p className="text-xl font-bold text-[var(--color-brand)]">{formatKHR(total)}</p>
            <p className="text-xs text-[var(--color-muted)]">{formatUSD(total)}</p>
          </div>
        </div>
      </div>

      <p className="mt-5 border-t border-[var(--color-border)] pt-4 text-center text-sm font-medium text-[var(--color-brand)]">
        {t('receipt.thankYou')}
      </p>
    </div>
  )
}

export default ReceiptView
