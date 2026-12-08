import React, { useState } from 'react'
import { Check, ImagePlus, LayoutGrid, Package, Tag, X } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Input from '../../../components/ui/Input'
import Select from '../../../components/ui/Select'
import Button from '../../../components/ui/Button'
import { BarcodeScanIcon } from '../../../components/shared/Icons'
import { PRODUCT_CATEGORIES } from '../../../config/constants'
import { useI18n } from '../../../i18n'

const ProductFormDialog = ({ open, onClose, initialProduct = null, onSubmit }) => {
  const { t } = useI18n()
  const isEdit = Boolean(initialProduct)
  const [name, setName] = useState(initialProduct?.name || '')
  const [sku, setSku] = useState(initialProduct?.sku || '')
  const [price, setPrice] = useState(initialProduct?.price ? String(initialProduct.price) : '')
  const [unit, setUnit] = useState(initialProduct?.unit || '')
  const [category, setCategory] = useState(initialProduct?.category || 'coffee')
  const [image, setImage] = useState(initialProduct?.image || '')
  const [imageError, setImageError] = useState('')

  const handleImageChange = (event) => {
    const file = event.target.files?.[0]
    event.target.value = ''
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
      title={isEdit ? t('products.formDialog.editTitle') : t('products.formDialog.addTitle')}
      subtitle={t('products.formDialog.subtitle')}
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            {t('common.cancel')}
          </Button>
          <Button type="submit" form="product-form" variant="primary" className="flex-1">
            <Check className="h-4 w-4" strokeWidth={1.8} />
            <span>{t('products.formDialog.saveBtn')}</span>
          </Button>
        </>
      }
    >
      <form id="product-form" onSubmit={handleSubmit} className="space-y-3">
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-[var(--color-muted)]">
            {t('products.formDialog.imageLabel')}
          </label>
          <div className="flex items-center gap-3 rounded-[12px] border border-dashed border-[var(--color-border)] bg-[var(--color-subtle)] p-3">
            {image ? (
              <img
                src={image}
                alt={name || t('products.formDialog.imageLabel')}
                className="h-16 w-16 shrink-0 rounded-[10px] object-cover"
              />
            ) : (
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[10px] bg-[var(--color-mint)] text-[var(--color-brand)]">
                <ImagePlus className="h-6 w-6" strokeWidth={1.8} />
              </div>
            )}
            <div className="flex min-w-0 flex-1 items-center justify-between gap-3">
              <p className="text-sm text-[var(--color-muted)]">
                {image
                  ? t('products.formDialog.imageSelected')
                  : t('products.formDialog.imageHint')}
              </p>
              <div className="flex shrink-0 items-center gap-2">
                <label className="inline-flex h-9 cursor-pointer items-center justify-center rounded-[10px] border border-[var(--color-border)] bg-[var(--color-white)] px-3 text-[13px] font-medium text-[var(--color-ink)] transition-colors hover:bg-[var(--color-subtle)]">
                  {image
                    ? t('products.formDialog.changeImage')
                    : t('products.formDialog.chooseImage')}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="sr-only"
                  />
                </label>
                {image ? (
                  <button
                    type="button"
                    onClick={() => {
                      setImage('')
                      setImageError('')
                    }}
                    aria-label={t('products.formDialog.removeImage')}
                    className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-[var(--color-border)] bg-[var(--color-white)] text-[var(--color-muted)] transition-colors hover:bg-[var(--color-subtle)]"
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
        />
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
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Select
            label={t('products.formDialog.categoryLabel')}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            options={PRODUCT_CATEGORIES.filter((c) => c.id !== 'all').map((c) => ({
              value: c.id,
              label: t(c.labelKey),
            }))}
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
