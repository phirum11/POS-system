import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Check, Plus, Printer, ReceiptText, Share } from 'lucide-react'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import ReceiptView from '../components/shared/ReceiptView'
import { PrintReceiptDialog, ShareReceiptDialog } from '../features/checkout'
import { useApp, useCart } from '../store/contexts'
import { useCurrency } from '../hooks/useCurrency'
import { useI18n } from '../i18n'
import { PATHS } from '../router/paths'

async function copyTextWithFallback(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text)
    return
  }
  const area = document.createElement('textarea')
  area.value = text
  area.setAttribute('readonly', '')
  area.style.position = 'fixed'
  area.style.opacity = '0'
  document.body.appendChild(area)
  area.select()
  document.execCommand('copy')
  document.body.removeChild(area)
}

function buildReceiptShareText(receipt, { formatKHR, formatUSD, paymentLabel, headerText }) {
  const lines = [headerText]
  if (receipt?.branchName) lines.push(receipt.branchName)
  const items = Array.isArray(receipt?.items) ? receipt.items : []
  if (items.length) {
    lines.push('---')
    items.forEach((item) => {
      const qty = Number(item.qty ?? item.quantity ?? 1)
      const unitPrice = Number(item.price ?? 0)
      lines.push(`${qty}x ${item.name} - ${formatKHR(qty * unitPrice)}`)
    })
  }
  const total = Number(receipt?.total) || 0
  lines.push('---')
  lines.push(`${formatKHR(total)} (${formatUSD(total)})`)
  if (paymentLabel) lines.push(paymentLabel)
  if (typeof window !== 'undefined' && window.location?.href) {
    lines.push(window.location.href)
  }
  return lines.join('\n')
}

const ReceiptPage = () => {
  const { orderId } = useParams()
  const navigate = useNavigate()
  const { transactions, notify } = useApp()
  const { lastReceipt } = useCart()
  const { formatKHR, formatUSD } = useCurrency()
  const { t } = useI18n()

  const [printOpen, setPrintOpen] = useState(false)
  const [shareOpen, setShareOpen] = useState(false)

  const receipt =
    lastReceipt?.id === orderId
      ? lastReceipt
      : transactions.find((tx) => tx.id === orderId || tx.orderNumber === orderId) || lastReceipt

  const total = Number(receipt?.total) || 0
  const paymentLabel =
    receipt?.paymentMethod === 'split'
      ? t('paymentMethods.splitLabel')
      : receipt?.paymentMethod && ['khqr', 'cash', 'card'].includes(receipt.paymentMethod)
        ? t(`paymentMethods.${receipt.paymentMethod}`)
        : receipt?.paymentMethodLabel

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
      <Card className="p-8 flex flex-col items-center text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-[18px] bg-[var(--color-mint)] text-[var(--color-brand)]">
          <Check className="h-7 w-7" strokeWidth={2} />
        </span>

        <h2 className="mt-5 text-2xl font-bold text-[var(--color-ink)]">{t('receipt.doneTitle')}</h2>
        <p className="mt-2 text-4xl font-bold text-[var(--color-brand)]">{formatKHR(total)}</p>
        <p className="mt-1 text-sm text-[var(--color-muted)]">
          {[formatUSD(total), paymentLabel].filter(Boolean).join(' · ')}
        </p>

        <div className="mt-7 w-full max-w-md space-y-2.5">
          <div className="grid grid-cols-2 gap-2.5">
            <Button variant="outline" onClick={() => setPrintOpen(true)}>
              <Printer className="h-4 w-4" strokeWidth={1.8} />
              <span>{t('receipt.printBtn')}</span>
            </Button>
            <Button variant="outline" onClick={() => setShareOpen(true)}>
              <Share className="h-4 w-4" strokeWidth={1.8} />
              <span>{t('receipt.shareBtn')}</span>
            </Button>
          </div>

          <Button variant="primary" size="lg" onClick={() => navigate(PATHS.REGISTER)} className="w-full">
            <Plus className="h-4 w-4" strokeWidth={2} />
            <span>{t('receipt.newSaleBtn')}</span>
          </Button>

          <Button variant="mint" size="lg" onClick={() => navigate(PATHS.TRANSACTIONS)} className="w-full">
            <ReceiptText className="h-4 w-4" strokeWidth={1.8} />
            <span>{t('receipt.viewTransactionsBtn')}</span>
          </Button>
        </div>
      </Card>

      <div className="receipt-print-area">
        <ReceiptView receipt={receipt} />
      </div>

      <PrintReceiptDialog
        open={printOpen}
        onClose={() => setPrintOpen(false)}
        receiptNumber={receipt?.orderNumber}
        onPrint={() => {
          setPrintOpen(false)
          notify(t('receipt.sentToPrinterToast'))
          setTimeout(() => {
            window.print()
          }, 120)
        }}
      />
      <ShareReceiptDialog
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        receiptNumber={receipt?.orderNumber}
        onShare={async () => {
          setShareOpen(false)
          const headerText = receipt?.orderNumber
            ? t('receipt.receiptHeader', { number: receipt.orderNumber })
            : t('receipt.receiptFallback')
          const shareText = buildReceiptShareText(receipt, {
            formatKHR,
            formatUSD,
            paymentLabel,
            headerText,
          })

          try {
            if (typeof navigator.share === 'function') {
              await navigator.share({
                title: headerText,
                text: shareText,
                url: window.location.href,
              })
              notify(t('receipt.copiedLinkToast'))
              return
            }
            await copyTextWithFallback(shareText)
            notify(t('receipt.copiedLinkToast'))
          } catch (error) {
            if (error?.name === 'AbortError') return
            try {
              await copyTextWithFallback(shareText)
              notify(t('receipt.copiedLinkToast'))
            } catch {
              notify(t('receipt.shareFailedToast'), 'error')
            }
          }
        }}
      />
    </div>
  )
}

export default ReceiptPage
