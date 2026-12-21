import React from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useApp, useCart } from '../store/contexts'
import { useI18n } from '../i18n'
import { PATHS } from '../router/paths'
import Toast from '../components/ui/Toast'

const CheckoutLayout = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { branch } = useApp()
  const { orderNumber, lastReceipt } = useCart()
  const { translate } = useI18n()

  const isReceipt = location.pathname.includes('/receipt')
  const title = isReceipt ? translate('checkout.layoutTitleReceipt') : t('checkout.layoutTitleCheckout')
  const activeNumber = (isReceipt ? lastReceipt?.orderNumber : orderNumber) || ''
  const branchName = branch?.name || ''
  const metaLabel = [activeNumber ? translate('common.receiptWithNumber', { number: activeNumber }) : '', branchName]
    .filter(Boolean)
  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-canvas)] text-[var(--color-ink)]">
      <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-white)] px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate(isReceipt ? PATHS.REGISTER : -1)}
            aria-label={translate('common.back')}
            className="flex h-10 w-10 items-center justify-center rounded-[6px] border border-[var(--color-border)] bg-[var(--color-white)] text-[var(--color-ink)] hover:bg-[var(--color-subtle)] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.8} />
          </button>
          <h1 className="text-lg sm:text-xl font-bold text-[var(--color-ink)]">{title}</h1>
        </div>

        {metaLabel ? <span className="text-xs sm:text-sm text-[var(--color-muted)]">{metaLabel}</span> : null}
      </header>

      <main className="flex-1 p-4 sm:p-6">
        <div className="mx-auto max-w-[1440px]">
          <Outlet />
        </div>
      </main>

      <Toast />
    </div>
  )
}

export default CheckoutLayout
