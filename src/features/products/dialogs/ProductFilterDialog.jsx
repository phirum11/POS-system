import React, { useEffect, useRef, useState } from 'react'
import { Check } from 'lucide-react'
import { PRODUCT_CATEGORIES } from '../../../config/constants'
import { useI18n } from '../../../i18n'

const ProductFilterDialog = ({ open = false, onClose, initialCategory = 'all', onApply }) => {
  const { t } = useI18n()
  const [category, setCategory] = useState(initialCategory)
  const menuRef = useRef(null)

  const options = PRODUCT_CATEGORIES.map((cat) => ({
    value: cat.id,
    label: t(cat.labelKey),
  }))

  useEffect(() => {
    setCategory(initialCategory)
  }, [initialCategory])

  useEffect(() => {
    if (!open) return undefined

    const handlePointerDown = (event) => {
      const container = menuRef.current?.parentElement
      if (container?.contains(event.target)) return
      onClose?.()
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose?.()
    }

    window.addEventListener('pointerdown', handlePointerDown)
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, onClose])

  if (!open) return null 

  const handleSelect = (value) => {
    setCategory(value)
    onApply?.(value)
    onClose?.()
  }

  return (
    <div
      ref={menuRef}
      id="product-category-options"
      role="listbox"
      className="absolute left-0 top-full z-50 mt-1 w-[200px] max-h-[280px] overflow-y-auto rounded-[6px] border border-[var(--color-border)] bg-[var(--color-white)] p-1"
    >
      {options.map((opt) => {
        const isSelected = String(opt.value) === String(category)
        return (
          <button
            key={opt.value}
            type="button"
            role="option"
            aria-selected={isSelected}
            onClick={() => handleSelect(opt.value)}
            className={`flex w-full items-center justify-between gap-2 rounded-[4px] px-3 py-2 text-left text-sm cursor-pointer ${
              isSelected
                ? 'bg-[var(--color-brand)] text-white'
                : 'text-[var(--color-ink)] hover:bg-[var(--color-subtle)]'
            }`}
          >
            <span className="truncate">{opt.label}</span>
            {isSelected ? <Check className="h-4 w-4 shrink-0" strokeWidth={1.8} /> : null}
          </button>
        )
      })}
    </div>
  )
}

export default ProductFilterDialog
