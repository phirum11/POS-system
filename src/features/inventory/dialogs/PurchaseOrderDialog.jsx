import React, { useState } from 'react'
import { Check, Package, Plus, Users } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Input from '../../../components/ui/Input'
import Button from '../../../components/ui/Button'

const PurchaseOrderDialog = ({ open, onClose, onConfirm }) => {
  const [supplier, setSupplier] = useState('')
  const [product, setProduct] = useState('')
  const [quantity, setQuantity] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!supplier.trim() || !product.trim()) return
    onConfirm?.({
      supplierName: supplier.trim(),
      productName: product.trim(),
      quantity: Number(quantity) || 0,
      createdAt: new Date().toISOString(),
    })
    setSupplier('')
    setProduct('')
    setQuantity('')
    onClose?.()
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="បញ្ជាទិញពីអ្នកផ្គត់ផ្គង់"
      subtitle="បង្កើតសំណើបញ្ជាទិញទំនិញបំពេញស្តុក"
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            បោះបង់
          </Button>
          <Button type="submit" form="po-form" variant="primary" className="flex-1">
            <Check className="h-4 w-4" strokeWidth={1.8} />
            <span>បង្កើតការបញ្ជាទិញ</span>
          </Button>
        </>
      }
    >
      <form id="po-form" onSubmit={handleSubmit} className="space-y-3">
        <Input
          label="អ្នកផ្គត់ផ្គង់"
          icon={Users}
          value={supplier}
          onChange={(e) => setSupplier(e.target.value)}
          placeholder="ជ្រើសឬវាយឈ្មោះអ្នកផ្គត់ផ្គង់"
        />
        <Input
          label="ផលិតផល"
          icon={Package}
          value={product}
          onChange={(e) => setProduct(e.target.value)}
          placeholder="ឈ្មោះផលិតផល"
        />
        <Input
          label="ចំនួនបញ្ជាទិញ"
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

export default PurchaseOrderDialog
