import React, { useState } from 'react'
import { Check, Package, Plus, Users } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Input from '../../../components/ui/Input'
import Button from '../../../components/ui/Button'
import { useI18n } from '../../../i18n'

const ReceiveStockDialog = ({ open, onClose, branchName = '', onConfirm }) => {
  const { t } = useI18n()
  const [supplier, setSupplier] = useState('')
  const [sku, setSku] = useState('')
  const [quantity, setQuantity] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const qty = Number(quantity) || 0
    if (!sku.trim() || qty <= 0) return
    onConfirm?.({
      supplier: supplier.trim(),
      sku: sku.trim(),
      quantity: qty,
      branchName,
    })
    setSupplier('')
    setSku('')
    setQuantity('')
    onClose?.()
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={t('inventory.receiveDialog.title')}
      subtitle={
        branchName
          ? t('inventory.receiveDialog.subtitleBranch', { branch: branchName })
          : t('inventory.receiveDialog.subtitleDefault')
      }
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            {t('common.cancel')}
          </Button>
          <Button type="submit" form="receive-stock-form" variant="primary" className="flex-1">
            <Check className="h-4 w-4" strokeWidth={1.8} />
            <span>{t('inventory.receiveDialog.confirm')}</span>
          </Button>
        </>
      }
    >
      <form id="receive-stock-form" onSubmit={handleSubmit} className="space-y-3">
        <Input
          label={t('inventory.receiveDialog.supplierLabel')}
          icon={Users}
          value={supplier}
          onChange={(e) => setSupplier(e.target.value)}
          placeholder={t('inventory.receiveDialog.supplierPlaceholder')}
        />
        <Input
          label={t('inventory.receiveDialog.skuLabel')}
          icon={Package}
          value={sku}
          onChange={(e) => setSku(e.target.value)}
          placeholder={t('inventory.receiveDialog.skuPlaceholder')}
        />
        <Input
          label={t('inventory.receiveDialog.quantityLabel')}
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
