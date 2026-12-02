import React from 'react'
import { Package, Plus } from 'lucide-react'
import { useCurrency } from '../../../hooks/useCurrency'
import { useI18n } from '../../../i18n'

const ProductCard = ({ product, onAdd, onSelectOptions }) => {
  const { formatKHR } = useCurrency()
  const { t } = useI18n()

  return (
    <div
      onClick={() => onSelectOptions?.(product)}
      className="group flex flex-col overflow-hidden rounded-[16px] border border-[var(--color-border)] bg-[var(--color-white)] transition-colors hover:border-[var(--color-brand)]/40 cursor-pointer"
    >
      <div className="h-28 w-full overflow-hidden bg-[var(--color-subtle)] flex items-center justify-center">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
          />
        ) : (
          <Package className="h-8 w-8 text-[var(--color-quiet)]" strokeWidth={1.6} />
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-3">
        <p className="text-sm font-medium text-[var(--color-ink)] line-clamp-1">{product.name}</p>
        <div className="mt-2 flex items-center justify-between gap-2">
          <span className="text-sm font-semibold text-[var(--color-brand)]">
            {formatKHR(product.price)}
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onAdd?.(product)
            }}
            aria-label={t('register.addProductAria', { name: product.name })}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-[var(--color-mint)] text-[var(--color-brand)] hover:bg-[var(--color-brand)] hover:text-white transition-colors cursor-pointer"
          >
            <Plus className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
