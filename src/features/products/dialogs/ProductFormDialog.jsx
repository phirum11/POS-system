import React, { useState } from 'react'
import { Check, LayoutGrid, Package, Tag } from 'lucide-react'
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
