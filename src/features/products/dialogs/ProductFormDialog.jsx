import React, { useRef, useState } from 'react'
import { Check, ImagePlus, LayoutGrid, Package, Tag, Upload, X } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Input from '../../../components/ui/Input'
import Select from '../../../components/ui/Select'
import Button from '../../../components/ui/Button'
import { BarcodeScanIcon } from '../../../components/shared/Icons'
import { PRODUCT_CATEGORIES } from '../../../config/constants'
import { useI18n } from '../../../i18n'
import { combineClassNames } from '../../../utils/combineClassNames'

const ProductFormDialog = ({ open, onClose, initialProduct = null, onSubmit }) => {
  const { t } = useI18n()
  const isEdit = Boolean(initialProduct)
  const fileInputRef = useRef(null)
  const [name, setName] = useState(initialProduct?.name || '')
  const [sku, setSku] = useState(initialProduct?.sku || '')
  const [price, setPrice] = useState(initialProduct?.price ? String(initialProduct.price) : '')
  const [unit, setUnit] = useState(initialProduct?.unit || '')
  const [category, setCategory] = useState(initialProduct?.category || 'coffee')
  const [image, setImage] = useState(initialProduct?.image || '')
  const [imageError, setImageError] = useState('')
  const [isDragging, setIsDragging] = useState(false)

  const processImageFile = (file) => {
    if (!file) return

    if (!file.type.startsWith('image/')) {
      setImageError(t('products.formDialog.invalidImage'))
      return
    }

    setImageError('')
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImage(reader.result)
      } else {
        setImageError(t('products.formDialog.invalidImage'))
      }
    }
    reader.onerror = () => setImageError(t('products.formDialog.invalidImage'))
    reader.readAsDataURL(file)
  }

  const handleImageChange = (event) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    processImageFile(file)
  }

  const handleDrop = (event) => {
    event.preventDefault()
    setIsDragging(false)
    const file = event.dataTransfer.files?.[0]
    processImageFile(file)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim()) return
    const cat = PRODUCT_CATEGORIES.find((c) => c.id === category)
    const categoryLabel = cat ? t(cat.labelKey) : ''
    onSubmit?.({
      id: initialProduct?.id || `prod-${Date.now()}`,
      name: name.trim(),
      sku: sku.trim(),
      barcode: sku.trim(),
      price: Number(price) || 0,
      unit: unit.trim(),
      category,
      categoryLabel,
      image,
      stock: initialProduct?.stock ?? 0,
      minStock: initialProduct?.minStock ?? 5,
    })
    onClose?.()
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="620px"
      title={isEdit ? t('products.formDialog.editTitle') : t('products.formDialog.addTitle')}
      subtitle={t('products.formDialog.subtitle')}
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            {t('common.cancel')}
          </Button>
          <Button
            type="submit"
            form="product-form"
            variant="primary"
            disabled={!name.trim()}
            className="flex-1"
          >
            <Check className="h-4 w-4" strokeWidth={2} />
            <span>{t('products.formDialog.saveBtn')}</span>
          </Button>
        </>
      }
    >
      <form id="product-form" onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-[var(--color-muted)]">
            {t('products.formDialog.imageLabel')}
          </label>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="sr-only"
          />
          <div
            onDragOver={(e) => {
              e.preventDefault()
              setIsDragging(true)
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                fileInputRef.current?.click()
              }
            }}
            className={combineClassNames(
              'group flex cursor-pointer items-center gap-4 rounded-[6px] border border-dashed p-3.5 transition-all',
              isDragging
                ? 'border-[var(--color-brand)] bg-[var(--color-mint)]/60'
                : 'border-[var(--color-border)] bg-[var(--color-subtle)]/75 hover:border-[var(--color-brand)]/60 hover:bg-[var(--color-subtle)]',
            )}
          >
            {image ? (
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-[6px] border border-[var(--color-border)] bg-[var(--color-white)] ">
                <img
                  src={image}
                  alt={name || t('products.formDialog.imageLabel')}
                  className="h-full w-full object-cover"
                />
              </div>
            ) : (
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[6px] bg-[var(--color-mint)] text-[var(--color-brand)] transition-transform duration-150 group-hover:scale-[1.03]">
                <ImagePlus className="h-6 w-6" strokeWidth={1.8} />
              </div>
            )}

            <div className="flex min-w-0 flex-1 items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-[var(--color-ink)]">
                  {image
                    ? t('products.formDialog.imageSelected')
                    : t('products.formDialog.dropHint')}
                </p>
                <p className="mt-0.5 text-xs text-[var(--color-muted)]">
                  {t('products.formDialog.imageFormats')}
                </p>
              </div>

              <div
                className="flex shrink-0 items-center gap-2"
                onClick={(e) => e.stopPropagation()}
              >
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload className="h-3.5 w-3.5" strokeWidth={1.8} />
                  <span>
                    {image
                      ? t('products.formDialog.changeImage')
                      : t('products.formDialog.chooseImage')}
                  </span>
                </Button>
                {image ? (
                  <button
                    type="button"
                    onClick={() => {
                      setImage('')
                      setImageError('')
                    }}
                    aria-label={t('products.formDialog.removeImage')}
                    title={t('products.formDialog.removeImage')}
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-[6px] border border-[var(--color-border)] bg-[var(--color-white)] text-[var(--color-muted)] transition-colors hover:border-[var(--color-red)]/30 hover:bg-[var(--color-red-bg)] hover:text-[var(--color-red)]"
                  >
                    <X className="h-4 w-4" strokeWidth={1.8} />
                  </button>
                ) : null}
              </div>
            </div>
          </div>
          {imageError ? <p className="text-xs text-[var(--color-red)]">{imageError}</p> : null}
        </div>

        <Input
          label={t('products.formDialog.nameLabel')}
          icon={Package}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={t('products.formDialog.namePlaceholder')}
          required
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <Input
            label={t('products.formDialog.skuLabel')}
            icon={BarcodeScanIcon}
            value={sku}
            onChange={(e) => setSku(e.target.value)}
            placeholder={t('products.formDialog.skuPlaceholder')}
          />
          <Input
            label={t('products.formDialog.priceLabel')}
            icon={Tag}
            type="number"
            min="0"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="0 ៛"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <Select
            label={t('products.formDialog.categoryLabel')}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            options={PRODUCT_CATEGORIES.filter((c) => c.id !== 'all' && c.id !== 'favorites').map(
              (c) => ({
                value: c.id,
                label: t(c.labelKey),
              }),
            )}
          />
          <Input
            label={t('products.formDialog.unitLabel')}
            icon={LayoutGrid}
            value={unit}
            onChange={(e) => setUnit(e.target.value)}
            placeholder={t('products.formDialog.unitPlaceholder')}
          />
        </div>
      </form>
    </Dialog>
  )
}

export default ProductFormDialog
