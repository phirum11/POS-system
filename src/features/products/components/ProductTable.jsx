import React, { useRef } from 'react'
import { Camera, ImagePlus, Pencil } from 'lucide-react'
import Table from '../../../components/ui/Table'
import Badge from '../../../components/ui/Badge'
import Button from '../../../components/ui/Button'
import { useCurrency } from '../../../hooks/useCurrency'
import { PRODUCT_CATEGORIES } from '../../../config/constants'
import { useI18n } from '../../../i18n'

const ProductTable = ({ products = [], onEdit, onUpdateImage, onImageError }) => {
  const { formatKHR } = useCurrency()
  const { t } = useI18n()
  const fileInputRef = useRef(null)
  const pendingProductRef = useRef(null)

  const getCategoryLabel = (row) => {
    const match = PRODUCT_CATEGORIES.find((cat) => cat.id === row.category)
    return match ? t(match.labelKey) : row.categoryLabel || ''
  }

  const triggerImagePick = (event, row) => {
    event.stopPropagation()
    pendingProductRef.current = row
    fileInputRef.current?.click()
  }

  const handleImageFileChange = (event) => {
    const file = event.target.files?.[0]
    const targetProduct = pendingProductRef.current
    event.target.value = ''
    pendingProductRef.current = null
    if (!file || !targetProduct) return

    if (!file.type.startsWith('image/')) {
      onImageError?.(t('products.formDialog.invalidImage'))
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUpdateImage?.(targetProduct, reader.result)
      } else {
        onImageError?.(t('products.formDialog.invalidImage'))
      }
    }
    reader.onerror = () => onImageError?.(t('products.formDialog.invalidImage'))
    reader.readAsDataURL(file)
  }

  const columns = [
    {
      key: 'name',
      label: t('products.columns.name'),
      cellClassName: 'min-w-[240px]',
      render: (row) => (
        <div className="flex items-center gap-3.5">
          <button
            type="button"
            onClick={(e) => triggerImagePick(e, row)}
            title={row.image ? t('products.changeImage') : t('products.uploadImage')}
            aria-label={row.image ? t('products.changeImage') : t('products.uploadImage')}
            className="group/thumb relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-[12px] border border-[var(--color-border)] bg-[var(--color-subtle)] transition-all hover:border-[var(--color-brand)]/50 hover:shadow-xs cursor-pointer"
          >
            {row.image ? (
              <img
                src={row.image}
                alt={row.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-200 group-hover/thumb:scale-105"
              />
            ) : (
              <ImagePlus
                className="h-5 w-5 text-[var(--color-quiet)] transition-colors group-hover/thumb:text-[var(--color-brand)]"
                strokeWidth={1.75}
              />
            )}
            <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[var(--color-dark)]/50 text-white opacity-0 transition-opacity duration-150 group-hover/thumb:opacity-100">
              <Camera className="h-4 w-4" strokeWidth={2} />
            </span>
          </button>

          <div className="min-w-0">
            <p className="truncate font-semibold text-[var(--color-ink)] leading-snug">
              {row.name}
            </p>
            {row.unit ? (
              <p className="mt-0.5 truncate text-xs text-[var(--color-muted)]">{row.unit}</p>
            ) : null}
          </div>
        </div>
      ),
    },
    {
      key: 'sku',
      label: t('products.columns.sku'),
      render: (row) => (
        <span className="inline-flex items-center rounded-[8px] bg-[var(--color-subtle)] px-2 py-1 font-mono text-xs font-medium text-[var(--color-muted)]">
          {row.sku || '—'}
        </span>
      ),
    },
    {
      key: 'categoryLabel',
      label: t('products.columns.category'),
      render: (row) => (
        <span className="inline-flex items-center rounded-[8px] border border-[var(--color-border)] bg-[var(--color-white)] px-2.5 py-1 text-xs font-medium text-[var(--color-text)]">
          {getCategoryLabel(row)}
        </span>
      ),
    },
    {
      key: 'price',
      label: t('products.columns.price'),
      headerClassName: 'text-right',
      cellClassName: 'text-right tabular-nums',
      render: (row) => (
        <span className="font-semibold text-[var(--color-ink)]">{formatKHR(row.price)}</span>
      ),
    },
    {
      key: 'stock',
      label: t('products.columns.stock'),
      headerClassName: 'text-right',
      cellClassName: 'text-right tabular-nums',
      render: (row) => {
        const qty = Number(row.stock) || 0
        const min = Number(row.minStock) || 5
        const toneClass =
          qty <= 0
            ? 'text-[var(--color-red)] font-semibold'
            : qty <= min
              ? 'text-[var(--color-amber)] font-semibold'
              : 'text-[var(--color-ink)] font-medium'
        return <span className={toneClass}>{qty}</span>
      },
    },
    {
      key: 'status',
      label: t('products.columns.status'),
      render: (row) => {
        const qty = Number(row.stock) || 0
        const min = Number(row.minStock) || 5
        const isOut = qty <= 0
        const isLow = qty > 0 && qty <= min
        return (
          <Badge tone={isOut ? 'red' : isLow ? 'amber' : 'mint'}>
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{
                backgroundColor: isOut
                  ? 'var(--color-red)'
                  : isLow
                    ? 'var(--color-amber)'
                    : 'var(--color-brand)',
              }}
            />
            {isOut
              ? t('products.statusOut')
              : isLow
                ? t('products.statusLow')
                : t('products.statusActive')}
          </Badge>
        )
      },
    },
    {
      key: 'actions',
      label: t('products.columns.actions'),
      headerClassName: 'text-right',
      cellClassName: 'text-right',
      render: (row) => (
        <div className="flex justify-end">
          <Button
            variant="ghost"
            size="icon"
            title={t('products.editProduct')}
            aria-label={t('products.editProduct')}
            onClick={(event) => {
              event.stopPropagation()
              onEdit?.(row)
            }}
            className="h-9 w-9 text-[var(--color-muted)] hover:text-[var(--color-brand)]"
          >
            <Pencil className="h-4 w-4" strokeWidth={1.8} />
          </Button>
        </div>
      ),
    },
  ]

  return (
    <>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleImageFileChange}
        className="sr-only"
      />
      <Table
        columns={columns}
        data={products}
        onRowClick={onEdit}
        emptyTitle={t('products.emptyTitle')}
        emptyDescription={t('products.emptyDesc')}
      />
    </>
  )
}

export default ProductTable
