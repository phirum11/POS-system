import React from 'react'
import { ArrowLeft, Banknote, ShoppingBag } from 'lucide-react'
import Button from '../../../components/ui/Button'
import CartItemRow from './CartItemRow'
import { useCart } from '../../../store/contexts'
import { useCurrency } from '../../../hooks/useCurrency'

const MobileCartDrawer = ({ open, onOpen, onClose, onCheckout }) => {
  const { items, subtotal, discountAmount, total, updateQuantity } = useCart()
  const { formatKHR, formatUSD } = useCurrency()

  return (
    <>
      {/* Floating Cart Bar on Mobile */}
      {!open ? (
        <div className="md:hidden fixed bottom-[68px] inset-x-4 z-30">
          <Button variant="primary" onClick={onOpen} className="w-full justify-between px-4 shadow-lg">
            <span className="flex items-center gap-2">
              <ShoppingBag className="h-4 w-4" strokeWidth={1.8} />
              <span>កន្ត្រក · {formatKHR(total)}</span>
            </span>
            <span className="text-xs opacity-90">{items.length} មុខ</span>
          </Button>
        </div>
      ) : null}

      {/* Fullscreen Cart Sheet on Mobile */}
      {open ? (
        <div className="md:hidden fixed inset-0 z-50 flex flex-col bg-[var(--color-canvas)] p-4 pb-20">
          <div className="flex items-center gap-3 pb-4">
            <button
              type="button"
              onClick={onClose}
              aria-label="ត្រឡប់ក្រោយ"
              className="flex h-10 w-10 items-center justify-center rounded-[12px] border border-[var(--color-border)] bg-[var(--color-white)]"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.8} />
            </button>
            <h2 className="text-xl font-bold text-[var(--color-ink)]">កន្ត្រកទំនិញ</h2>
          </div>

          <div className="flex-1 overflow-y-auto rounded-[18px] border border-[var(--color-border)] bg-[var(--color-white)] p-4 flex flex-col justify-between">
            <div className="divide-y divide-[var(--color-border)]">
              {items.length === 0 ? (
                <p className="py-12 text-center text-sm text-[var(--color-muted)]">កន្ត្រកនៅទទេ</p>
              ) : (
                items.map((item) => (
                  <CartItemRow key={item.lineKey} item={item} onChangeQuantity={updateQuantity} />
                ))
              )}
            </div>

            <div className="mt-4 border-t border-[var(--color-border)] pt-4 space-y-2">
              <div className="flex justify-between text-xs text-[var(--color-muted)]">
                <span>សរុបរង</span>
                <span>{formatKHR(subtotal)}</span>
              </div>
              <div className="flex justify-between text-xs text-[var(--color-muted)]">
                <span>បញ្ចុះតម្លៃ</span>
                <span className="text-[var(--color-brand)]">− {formatKHR(discountAmount)}</span>
              </div>
              <div className="flex items-baseline justify-between pt-2 border-t border-[var(--color-border)]">
                <span className="text-base font-bold text-[var(--color-ink)]">សរុបត្រូវបង់</span>
                <div className="text-right">
                  <p className="text-xl font-bold text-[var(--color-brand)]">{formatKHR(total)}</p>
                  <p className="text-xs text-[var(--color-muted)]">{formatUSD(total)}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-3">
            <Button
              variant="primary"
              disabled={items.length === 0}
              onClick={onCheckout}
              className="w-full"
            >
              <Banknote className="h-4 w-4" strokeWidth={1.8} />
              <span>បង់ប្រាក់ · {formatKHR(total)}</span>
            </Button>
          </div>
        </div>
      ) : null}
    </>
  )
}

export default MobileCartDrawer
