import React, { useState } from 'react'
import { Check, Package, Plus, Users } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Input from '../../../components/ui/Input'
import Button from '../../../components/ui/Button'
import { useI18n } from '../../../i18n'

const PurchaseOrderDialog = ({ open, onClose, onConfirm }) => {
  const { t } = useI18n()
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
      title={t('inventory.poDialog.title')}
      subtitle={t('inventory.poDialog.subtitle')}
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            {t('common.cancel')}
          </Button>
          <Button type="submit" form="po-form" variant="primary" className="flex-1">
            <Check className="h-4 w-4" strokeWidth={1.8} />
            <span>{t('inventory.poDialog.confirm')}</span>
          </Button>
        </>
      }
    >
      <form id="po-form" onSubmit={handleSubmit} className="space-y-3">
        <Input
          label={t('inventory.poDialog.supplierLabel')}
          icon={Users}
          value={supplier}
          onChange={(e) => setSupplier(e.target.value)}
          placeholder={t('inventory.poDialog.supplierPlaceholder')}
        />
        <Input
          label={t('inventory.poDialog.productLabel')}
          icon={Package}
          value={product}
          onChange={(e) => setProduct(e.target.value)}
          placeholder={t('inventory.poDialog.productPlaceholder')}
        />
        <Input
          label={t('inventory.poDialog.quantityLabel')}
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
