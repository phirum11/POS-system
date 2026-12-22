import React, { useState } from 'react'
import { Boxes, Check, Hash, Package, Pencil, Store } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Input from '../../../components/ui/Input'
import Select from '../../../components/ui/Select'
import Button from '../../../components/ui/Button'
import { useI18n } from '../../../i18n'

const AdjustStockDialog = ({ open, onClose, initialItem = null, onConfirm }) => {
  const { t } = useI18n()
  const [name, setName] = useState(initialItem?.name ?? '')
  const [sku, setSku] = useState(initialItem?.sku ?? '')
  const [branchName, setBranchName] = useState(initialItem?.branchName ?? '')
  const [quantity, setQuantity] = useState(
    initialItem?.quantity !== undefined ? String(initialItem.quantity) : '',
  )
  const [minQuantity, setMinQuantity] = useState(
    initialItem?.minQuantity !== undefined ? String(initialItem.minQuantity) : '',
  )
  const [status, setStatus] = useState(
    initialItem?.status ||
      (Number(initialItem?.quantity) <= 0
        ? 'out'
        : Number(initialItem?.quantity) <= (Number(initialItem?.minQuantity) || 5)
          ? 'low'
          : 'inStock'),
  )
  const statusOptions = [
    { value: 'inStock', label: t('inventory.statusInStock') },
    { value: 'low', label: t('inventory.statusLow') },
    { value: 'out', label: t('inventory.statusOut') },
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    const nextQuantity = Number(quantity)
    const nextMinQuantity = Number(minQuantity)
    if (
      !name.trim() ||
      !sku.trim() ||
      !branchName.trim() ||
      quantity.trim() === '' ||
      minQuantity.trim() === '' ||
      !Number.isFinite(nextQuantity) ||
      !Number.isFinite(nextMinQuantity) ||
      nextQuantity < 0 ||
      nextMinQuantity < 0 ||
      !statusOptions.some((option) => option.value === status)
    ) {
      return
    }

    onConfirm?.({
      inventoryId: initialItem?.id,
      productId: initialItem?.productId,
      originalSku: initialItem?.sku ?? sku.trim(),
      name: name.trim(),
      sku: sku.trim(),
      branchName: branchName.trim(),
      quantity: nextQuantity,
      minQuantity: nextMinQuantity,
      status,
    })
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
      <form id="adjust-stock-form" onSubmit={handleSubmit} className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Input
          label={t('inventory.stockCols.product')}
          icon={Package}
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <Input
          label={t('inventory.stockCols.sku')}
          icon={Hash}
          value={sku}
          onChange={(e) => setSku(e.target.value)}
          required
        />
        <Input
          label={t('inventory.stockCols.branch')}
          icon={Store}
          value={branchName}
          onChange={(e) => setBranchName(e.target.value)}
          required
        />
        <Input
          label={t('inventory.stockCols.quantity')}
          icon={Pencil}
          type="number"
          min="0"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          placeholder="0"
          required
        />
        <Input
          label={t('inventory.stockCols.minQuantity')}
          icon={Boxes}
          type="number"
          min="0"
          value={minQuantity}
          onChange={(e) => setMinQuantity(e.target.value)}
          placeholder="0"
          required
        />
        <Select
          label={t('inventory.stockCols.status')}
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          options={statusOptions}
        />
      </form>
    </Dialog>
  )
}

export default AdjustStockDialog
