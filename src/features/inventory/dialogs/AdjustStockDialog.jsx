import React, { useState } from 'react'
import { Check, Package, Pencil } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Input from '../../../components/ui/Input'
import Button from '../../../components/ui/Button'
import { useI18n } from '../../../i18n'

const AdjustStockDialog = ({ open, onClose, initialItem = null, onConfirm }) => {
  const { t } = useI18n()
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
      title={t('inventory.adjustDialog.title')}
      subtitle={t('inventory.adjustDialog.subtitle')}
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            {t('common.cancel')}
          </Button>
          <Button type="submit" form="adjust-stock-form" variant="primary" className="flex-1">
            <Check className="h-4 w-4" strokeWidth={1.8} />
            <span>{t('common.save')}</span>
          </Button>
        </>
      }
    >
      <form id="adjust-stock-form" onSubmit={handleSubmit} className="space-y-3">
        <Input
          label={t('inventory.adjustDialog.skuLabel')}
          icon={Package}
          value={sku}
          onChange={(e) => setSku(e.target.value)}
          placeholder={t('inventory.adjustDialog.skuPlaceholder')}
        />
        <Input
          label={t('inventory.adjustDialog.quantityLabel')}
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
