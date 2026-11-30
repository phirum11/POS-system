import React, { useState } from 'react'
import { Check, LayoutGrid, Package, Tag } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Input from '../../../components/ui/Input'
import Select from '../../../components/ui/Select'
import Button from '../../../components/ui/Button'
import { BarcodeScanIcon } from '../../../components/shared/Icons'
import { PRODUCT_CATEGORIES } from '../../../config/constants'

const ProductFormDialog = ({ open, onClose, initialProduct = null, onSubmit }) => {
  const isEdit = Boolean(initialProduct)
  const [name, setName] = useState(initialProduct?.name || '')
  const [sku, setSku] = useState(initialProduct?.sku || '')
  const [price, setPrice] = useState(initialProduct?.price ? String(initialProduct.price) : '')
  const [unit, setUnit] = useState(initialProduct?.unit || '')
  const [category, setCategory] = useState(initialProduct?.category || 'coffee')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim()) return
    const categoryLabel = PRODUCT_CATEGORIES.find((c) => c.id === category)?.label || ''
    onSubmit?.({
      id: initialProduct?.id || `prod-${Date.now()}`,
      name: name.trim(),
      sku: sku.trim(),
      barcode: sku.trim(),
      price: Number(price) || 0,
      unit: unit.trim() || 'ឯកតា',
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
      title={isEdit ? 'កែព័ត៌មានផលិតផល' : 'បន្ថែមផលិតផល'}
      subtitle="កំណត់ឈ្មោះ បាកូដ តម្លៃ និងឯកតា"
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            បោះបង់
          </Button>
          <Button type="submit" form="product-form" variant="primary" className="flex-1">
            <Check className="h-4 w-4" strokeWidth={1.8} />
            <span>រក្សាទុកផលិតផល</span>
          </Button>
        </>
      }
    >
      <form id="product-form" onSubmit={handleSubmit} className="space-y-3">
        <Input
          label="ឈ្មោះផលិតផល"
          icon={Package}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="ឧ. ទឹកដោះគោស្រស់"
        />
        <Input
          label="SKU ឬបាកូដ"
          icon={BarcodeScanIcon}
          value={sku}
          onChange={(e) => setSku(e.target.value)}
          placeholder="បញ្ចូលលេខ SKU ឬបាកូដ"
        />
        <Input
          label="តម្លៃលក់"
          icon={Tag}
          type="number"
          min="0"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="0 ៛"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Select
            label="ប្រភេទ"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            options={PRODUCT_CATEGORIES.filter((c) => c.id !== 'all').map((c) => ({
              value: c.id,
              label: c.label,
            }))}
          />
          <Input
            label="ឯកតា និងវ៉ារ្យ៉ង់"
            icon={LayoutGrid}
            value={unit}
            onChange={(e) => setUnit(e.target.value)}
            placeholder="ឧ. ដប · 250 មីលីលីត្រ"
          />
        </div>
      </form>
    </Dialog>
  )
}

export default ProductFormDialog
