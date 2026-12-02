import React from 'react'
import { Minus, Package, Plus } from 'lucide-react'
import { useCurrency } from '../../../hooks/useCurrency'
import { useI18n } from '../../../i18n'

const CartItemRow = ({ item, onChangeQuantity }) => {
  const { formatKHR } = useCurrency()
  const { t } = useI18n()
  const unitLabel = item.unitKey ? t(item.unitKey) : item.unit || t('common.unit')

  return (
    <div className="flex items-start gap-3 py-3">
      <div className="h-12 w-12 shrink-0 overflow-hidden rounded-[10px] border border-[var(--color-border)] bg-[var(--color-subtle)] flex items-center justify-center">
        {item.image ? (
          <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
        ) : (
          <Package className="h-5 w-5 text-[var(--color-quiet)]" strokeWidth={1.6} />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm font-medium text-[var(--color-ink)] truncate">{item.name}</p>
          <span className="text-sm font-semibold text-[var(--color-ink)] whitespace-nowrap">
            {formatKHR(item.price * item.quantity)}
          </span>
        </div>

        <div className="mt-1.5 flex items-center justify-between gap-2">
          <span className="text-xs text-[var(--color-muted)]">
            {formatKHR(item.price)} / {unitLabel}
          </span>

          <div className="flex items-center gap-1 rounded-[10px] border border-[var(--color-border)] bg-[var(--color-white)] p-0.5">
            <button
              type="button"
              onClick={() => onChangeQuantity?.(item.lineKey, -1)}
              aria-label={t('common.decrease')}
              className="flex h-6 w-6 items-center justify-center rounded-md text-[var(--color-ink)] hover:bg-[var(--color-subtle)] cursor-pointer"
            >
              <Minus className="h-3.5 w-3.5" strokeWidth={2} />
            </button>
            <span className="min-w-6 text-center text-xs font-semibold text-[var(--color-ink)]">
              {item.quantity}
            </span>
            <button
              type="button"
              onClick={() => onChangeQuantity?.(item.lineKey, 1)}
              aria-label={t('common.increase')}
              className="flex h-6 w-6 items-center justify-center rounded-md text-[var(--color-brand)] hover:bg-[var(--color-mint)] cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CartItemRow
