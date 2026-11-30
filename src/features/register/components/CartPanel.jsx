import React from 'react'
import {
  Banknote,
  ChevronDown,
  ChevronRight,
  Clock,
  FileText,
  ShoppingBag,
  Tag,
  Trash2,
  User,
} from 'lucide-react'
import Button from '../../../components/ui/Button'
import CartItemRow from './CartItemRow'
import { ORDER_TYPES } from '../../../config/constants'
import { useCart } from '../../../store/contexts'
import { useCurrency } from '../../../hooks/useCurrency'

const CartPanel = ({
  onSelectCustomer,
  onOpenDiscount,
  onOpenNote,
  onOpenClearCart,
  onHoldOrder,
  onCheckout,
}) => {
  const {
    items,
    orderNumber,
    customer,
    orderType,
    setOrderType,
    subtotal,
    discountAmount,
    total,
    updateQuantity,
  } = useCart()
  const { formatKHR, formatUSD } = useCurrency()

  return (
    <aside className="flex h-full flex-col rounded-[16px] border border-[var(--color-border)] bg-[var(--color-white)] p-4">
      {/* Header */}
      <div className="flex items-center justify-between gap-2 pb-3">
        <div className="flex items-center gap-2">
          <ShoppingBag className="h-5 w-5 text-[var(--color-brand)]" strokeWidth={1.8} />
          <h2 className="text-lg font-bold text-[var(--color-ink)]">កន្ត្រកទំនិញ</h2>
        </div>
        {orderNumber ? (
          <span className="text-xs font-medium text-[var(--color-muted)]">#{orderNumber}</span>
        ) : null}
      </div>

      {/* Customer & Order type selectors */}
      <div className="space-y-2 pb-3 border-b border-[var(--color-border)]">
        <button
          type="button"
          onClick={onSelectCustomer}
          className="flex h-10 w-full items-center justify-between rounded-[12px] border border-[var(--color-border)] bg-[var(--color-white)] px-3.5 text-sm text-[var(--color-ink)] hover:bg-[var(--color-subtle)] cursor-pointer"
        >
          <span className="flex items-center gap-2 truncate">
            <User className="h-4 w-4 text-[var(--color-muted)]" strokeWidth={1.8} />
            <span className="truncate">{customer?.name || 'ជ្រើសអតិថិជន'}</span>
          </span>
          <ChevronRight className="h-4 w-4 text-[var(--color-muted)] shrink-0" />
        </button>

        <div className="relative flex items-center">
          <ShoppingBag
            className="pointer-events-none absolute left-3.5 h-4 w-4 text-[var(--color-brand)]"
            strokeWidth={1.8}
          />
          <select
            value={orderType}
            onChange={(e) => setOrderType(e.target.value)}
            aria-label="ប្រភេទការបញ្ជាទិញ"
            className="h-10 w-full appearance-none rounded-[12px] bg-[var(--color-mint)] pl-10 pr-9 text-sm font-medium text-[var(--color-brand)] focus:outline-none cursor-pointer"
          >
            {ORDER_TYPES.map((type) => (
              <option key={type.id} value={type.id}>
                {type.label}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3 h-4 w-4 text-[var(--color-brand)]"
            strokeWidth={1.8}
          />
        </div>
      </div>

      {/* Cart items or empty state */}
      <div className="flex-1 overflow-y-auto divide-y divide-[var(--color-border)] min-h-[180px]">
        {items.length === 0 ? (
          <div className="flex h-full min-h-[220px] flex-col items-center justify-center text-center px-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-[var(--color-mint)] text-[var(--color-brand)]">
              <ShoppingBag className="h-6 w-6" strokeWidth={1.8} />
            </span>
            <p className="mt-3 text-sm font-bold text-[var(--color-ink)]">កន្ត្រកនៅទទេ</p>
            <p className="mt-1 text-xs text-[var(--color-muted)]">ជ្រើសទំនិញ ឬស្កេនបាកូដ</p>
          </div>
        ) : (
          items.map((item) => (
            <CartItemRow key={item.lineKey} item={item} onChangeQuantity={updateQuantity} />
          ))
        )}
      </div>

      {/* Discount & Note quick actions */}
      {items.length > 0 ? (
        <div className="grid grid-cols-2 gap-2 pt-3 border-t border-[var(--color-border)]">
          <Button variant="outline" size="sm" onClick={onOpenDiscount}>
            <Tag className="h-3.5 w-3.5 text-[var(--color-brand)]" strokeWidth={1.8} />
            <span>បញ្ចុះតម្លៃ</span>
          </Button>
          <Button variant="outline" size="sm" onClick={onOpenNote}>
            <FileText className="h-3.5 w-3.5 text-[var(--color-brand)]" strokeWidth={1.8} />
            <span>ចំណាំ</span>
          </Button>
        </div>
      ) : null}

      {/* Totals & Actions */}
      <div className="mt-3 border-t border-[var(--color-border)] pt-3 space-y-2">
        <div className="flex items-center justify-between text-xs text-[var(--color-muted)]">
          <span>សរុបរង</span>
          <span>{formatKHR(subtotal)}</span>
        </div>
        <div className="flex items-center justify-between text-xs text-[var(--color-muted)]">
          <span>បញ្ចុះតម្លៃ</span>
          <span className="text-[var(--color-brand)]">− {formatKHR(discountAmount)}</span>
        </div>

        <div className="flex items-baseline justify-between pt-1">
          <span className="text-sm font-bold text-[var(--color-ink)]">សរុបត្រូវបង់</span>
          <div className="text-right">
            <p className="text-xl font-bold text-[var(--color-brand)]">{formatKHR(total)}</p>
            <p className="text-[11px] text-[var(--color-muted)]">{formatUSD(total)}</p>
          </div>
        </div>

        <div className="pt-2 space-y-2">
          <Button
            variant={items.length > 0 ? 'primary' : 'subtle'}
            disabled={items.length === 0}
            onClick={onCheckout}
            className="w-full"
          >
            <Banknote className="h-4 w-4" strokeWidth={1.8} />
            <span>{items.length > 0 ? `បង់ប្រាក់ · ${formatKHR(total)}` : 'បង់ប្រាក់'}</span>
          </Button>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              disabled={items.length === 0}
              onClick={onHoldOrder}
              className="flex-1"
            >
              <Clock className="h-4 w-4" strokeWidth={1.8} />
              <span>រក្សាទុកវិក្កយបត្រ</span>
            </Button>

            <Button
              variant="outline"
              size="icon"
              disabled={items.length === 0}
              onClick={onOpenClearCart}
              aria-label="សម្អាតកន្ត្រក"
            >
              <Trash2 className="h-4 w-4" strokeWidth={1.8} />
            </Button>
          </div>

          <p className="text-center text-[11px] text-[var(--color-muted)]">ចុច Enter ដើម្បីបង់ប្រាក់</p>
        </div>
      </div>
    </aside>
  )
}

export default CartPanel
