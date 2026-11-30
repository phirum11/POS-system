import React, { useState } from 'react'
import { Check, Package, Pencil } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Input from '../../../components/ui/Input'
import Button from '../../../components/ui/Button'

const AdjustStockDialog = ({ open, onClose, initialItem = null, onConfirm }) => {
  const [sku, setSku] = useState(initialItem?.sku || '')
  const [quantity, setQuantity] = useState(
    initialItem?.quantity !== undefined ? String(initialItem.quantity) : '',
  )

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!sku.trim()) return
    onConfirm?.({ sku: sku.trim(), quantity: Number(quantity) || 0 })
    onClose?.()
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="កែចំនួនស្តុក"
      subtitle="កែសម្រួលចំនួនស្តុកជាក់ស្តែងក្នុងឃ្លាំង"
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            បោះបង់
          </Button>
          <Button type="submit" form="adjust-stock-form" variant="primary" className="flex-1">
            <Check className="h-4 w-4" strokeWidth={1.8} />
            <span>រក្សាទុក</span>
          </Button>
        </>
      }
    >
      <form id="adjust-stock-form" onSubmit={handleSubmit} className="space-y-3">
        <Input
          label="ផលិតផល / SKU"
          icon={Package}
          value={sku}
          onChange={(e) => setSku(e.target.value)}
          placeholder="បញ្ចូល SKU"
        />
        <Input
          label="ចំនួនថ្មី"
          icon={Pencil}
          type="number"
          min="0"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          placeholder="0"
        />
      </form>
    </Dialog>
  )
}

export default AdjustStockDialog
