import React, { useState } from 'react'
import { Check, Package, Plus, Users } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Input from '../../../components/ui/Input'
import Button from '../../../components/ui/Button'

const ReceiveStockDialog = ({ open, onClose, branchName = '', onConfirm }) => {
  const [supplier, setSupplier] = useState('')
  const [sku, setSku] = useState('')
  const [quantity, setQuantity] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const qty = Number(quantity) || 0
    if (!sku.trim() || qty <= 0) return
    onConfirm?.({ supplier: supplier.trim(), sku: sku.trim(), quantity: qty })
    setSupplier('')
    setSku('')
    setQuantity('')
    onClose?.()
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="ទទួលទំនិញ"
      subtitle={branchName ? `កត់ត្រាទំនិញចូលស្តុកនៅ${branchName}` : 'កត់ត្រាទំនិញចូលស្តុក'}
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            បោះបង់
          </Button>
          <Button type="submit" form="receive-stock-form" variant="primary" className="flex-1">
            <Check className="h-4 w-4" strokeWidth={1.8} />
            <span>បញ្ជាក់ទទួល</span>
          </Button>
        </>
      }
    >
      <form id="receive-stock-form" onSubmit={handleSubmit} className="space-y-3">
        <Input
          label="អ្នកផ្គត់ផ្គង់"
          icon={Users}
          value={supplier}
          onChange={(e) => setSupplier(e.target.value)}
          placeholder="ឈ្មោះអ្នកផ្គត់ផ្គង់"
        />
        <Input
          label="ផលិតផល / SKU"
          icon={Package}
          value={sku}
          onChange={(e) => setSku(e.target.value)}
          placeholder="ឈ្មោះផលិតផល ឬ SKU"
        />
        <Input
          label="ចំនួនទទួល"
          icon={Plus}
          type="number"
          min="1"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          placeholder="0"
        />
      </form>
    </Dialog>
  )
}

export default ReceiveStockDialog
