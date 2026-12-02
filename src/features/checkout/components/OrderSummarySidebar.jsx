import React from 'react'
import { RefreshCw } from 'lucide-react'
import Card from '../../../components/ui/Card'
import Badge from '../../../components/ui/Badge'
import CartItemRow from '../../register/components/CartItemRow'
import { useCart } from '../../../store/contexts'
import { useCurrency } from '../../../hooks/useCurrency'
import { useI18n } from '../../../i18n'

const OrderSummarySidebar = () => {
  const { items, orderNumber, subtotal, discountAmount, total, updateQuantity } = useCart()
  const { formatKHR, formatUSD, exchangeRate } = useCurrency()
  const { t } = useI18n()

  return (
    <Card className="p-5 flex flex-col justify-between gap-6">
      <div>
        <h3 className="text-lg font-bold text-[var(--color-ink)]">{t('checkout.summaryTitle')}</h3>
        {orderNumber ? (
          <div className="mt-2">
            <Badge tone="mint">{t('common.receiptWithNumber', { number: orderNumber })}</Badge>
          </div>
        ) : null}

        <div className="mt-4 divide-y divide-[var(--color-border)] max-h-[320px] overflow-y-auto">
          {items.length === 0 ? (
            <p className="py-10 text-center text-sm text-[var(--color-muted)]">{t('checkout.emptyCart')}</p>
          ) : (
            items.map((item) => (
              <CartItemRow key={item.lineKey} item={item} onChangeQuantity={updateQuantity} />
            ))
          )}
        </div>
      </div>

      <div className="space-y-4">
        <div className="border-t border-[var(--color-border)] pt-4 space-y-2 text-sm">
          <div className="flex justify-between text-[var(--color-muted)]">
            <span>{t('register.subtotal')}</span>
            <span>{formatKHR(subtotal)}</span>
          </div>
          <div className="flex justify-between text-[var(--color-muted)]">
            <span>{t('register.discount')}</span>
            <span className="text-[var(--color-brand)]">− {formatKHR(discountAmount)}</span>
          </div>
          <div className="flex items-baseline justify-between pt-2 border-t border-[var(--color-border)]">
            <span className="text-base font-bold text-[var(--color-ink)]">{t('register.totalPay')}</span>
            <div className="text-right">
              <p className="text-2xl font-bold text-[var(--color-brand)]">{formatKHR(total)}</p>
              <p className="text-xs text-[var(--color-muted)]">{formatUSD(total)}</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-[12px] bg-[var(--color-subtle)] px-4 py-3 text-xs">
          <RefreshCw className="h-4 w-4 shrink-0 text-[var(--color-brand)]" strokeWidth={1.8} />
          <div>
            <p className="text-[var(--color-muted)]">{t('checkout.storeRate')}</p>
            <p className="font-semibold text-[var(--color-ink)]">
              1 USD = {exchangeRate.toLocaleString('en-US')} KHR
            </p>
          </div>
        </div>
      </div>
    </Card>
  )
}

export default OrderSummarySidebar
