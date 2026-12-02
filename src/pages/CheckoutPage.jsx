import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Card from '../components/ui/Card'
import {
  CardPaymentPanel,
  CashPaymentPanel,
  KhqrPaymentPanel,
  OrderSummarySidebar,
  PaymentMethodTabs,
  PaymentUnconfirmedDialog,
  SplitPaymentPanel,
} from '../features/checkout'
import { useApp, useCart } from '../store/contexts'
import { useI18n } from '../i18n'
import { PATHS } from '../router/paths'

const CheckoutPage = () => {
  const navigate = useNavigate()
  const { addTransaction, currentUser, registerLabel } = useApp()
  const { t } = useI18n()
  const {
    items,
    orderNumber,
    customer,
    subtotal,
    discountAmount,
    total,
    clearCart,
    setLastReceipt,
  } = useCart()

  const [method, setMethod] = useState('khqr')
  const [unconfirmedOpen, setUnconfirmedOpen] = useState(false)

  const handleConfirmPayment = (paymentInfo) => {
    const id = orderNumber || `KP-${String(Date.now()).slice(-4)}`
    const receipt = {
      id,
      orderNumber: id,
      items,
      subtotal,
      discountAmount,
      total,
      customerName: customer?.name || t('common.walkInCustomer'),
      paymentMethod: paymentInfo.method,
      paymentMethodLabel: paymentInfo.label,
      paidKHR: paymentInfo.paidKHR ?? total,
      changeKHR: paymentInfo.changeKHR ?? 0,
      cashierName: currentUser?.name || ' ',
      registerName: registerLabel || ' ',
      status: 'paid',
      createdAt: new Date().toISOString(),
    }

    addTransaction(receipt)
    setLastReceipt(receipt)
    clearCart()
    navigate(`${PATHS.RECEIPT_BASE}/${id}`)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <Card className="lg:col-span-8 p-6">
        <div className="pb-5 border-b border-[var(--color-border)] space-y-4">
          <div>
            <h2 className="text-2xl font-bold text-[var(--color-ink)]">{t('checkout.chooseMethodTitle')}</h2>
            <p className="mt-1 text-sm text-[var(--color-muted)]">{t('checkout.chooseMethodSubtitle')}</p>
          </div>
          <PaymentMethodTabs activeMethod={method} onChange={setMethod} />
        </div>

        {method === 'khqr' ? (
          <KhqrPaymentPanel
            total={total}
            onConfirm={handleConfirmPayment}
            onReportUnconfirmed={() => setUnconfirmedOpen(true)}
          />
        ) : method === 'cash' ? (
          <CashPaymentPanel total={total} onConfirm={handleConfirmPayment} />
        ) : method === 'card' ? (
          <CardPaymentPanel total={total} onConfirm={handleConfirmPayment} />
        ) : (
          <SplitPaymentPanel total={total} onConfirm={handleConfirmPayment} />
        )}
      </Card>

      <div className="lg:col-span-4 lg:sticky lg:top-[88px]">
        <OrderSummarySidebar />
      </div>

      <PaymentUnconfirmedDialog
        open={unconfirmedOpen}
        onClose={() => setUnconfirmedOpen(false)}
        onRetryMethod={() => setUnconfirmedOpen(false)}
      />
    </div>
  )
}

export default CheckoutPage
