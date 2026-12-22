import React, { useState } from 'react'
import { Boxes, Check, Hash, Package, Pencil, Store } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Input from '../../../components/ui/Input'
import Select from '../../../components/ui/Select'
import Button from '../../../components/ui/Button'
import { useI18n } from '../../../i18n'

const ReceiveStockDialog = ({ open, onClose, branchName = '', onConfirm }) => {
  const { t } = useI18n()
  const [name, setName] = useState('')
  const [sku, setSku] = useState('')
  const [stockBranch, setStockBranch] = useState(branchName)
  const [quantity, setQuantity] = useState('')
  const [minQuantity, setMinQuantity] = useState('')
  const [status, setStatus] = useState('inStock')

  const statusOptions = [
    { value: 'inStock', label: t('inventory.statusInStock') },
    { value: 'low', label: t('inventory.statusLow') },
    { value: 'out', label: t('inventory.statusOut') },
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    const qty = Number(quantity)
    const minQty = Number(minQuantity)
    if (
      !name.trim() ||
      !sku.trim() ||
      !stockBranch.trim() ||
      quantity.trim() === '' ||
      minQuantity.trim() === '' ||
      !Number.isFinite(qty) ||
      !Number.isFinite(minQty) ||
      qty <= 0 ||
      minQty < 0 ||
      !statusOptions.some((option) => option.value === status)
    ) {
      return
    }

    onConfirm?.({
      name: name.trim(),
      sku: sku.trim(),
      quantity: qty,
      branchName: stockBranch.trim(),
      minQuantity: minQty,
      status,
    })
    setName('')
    setSku('')
    setStockBranch(branchName)
    setQuantity('')
    setMinQuantity('')
    setStatus('inStock')
    onClose?.()
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="620px"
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
      <form id="receive-stock-form" onSubmit={handleSubmit} className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Input
          label={t('inventory.receiveDialog.productLabel')}
          icon={Package}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={t('inventory.receiveDialog.productPlaceholder')}
          required
        />
        <Input
          label={t('inventory.receiveDialog.skuLabel')}
          icon={Hash}
          value={sku}
          onChange={(e) => setSku(e.target.value)}
          placeholder={t('inventory.receiveDialog.skuPlaceholder')}
          required
        />
        <Input
          label={t('inventory.receiveDialog.branchLabel')}
          icon={Store}
          value={stockBranch}
          onChange={(e) => setStockBranch(e.target.value)}
          placeholder={t('inventory.receiveDialog.branchPlaceholder')}
          required
        />
        <Input
          label={t('inventory.receiveDialog.quantityLabel')}
          icon={Pencil}
          type="number"
          min="1"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          placeholder="0"
          required
        />
        <Input
          label={t('inventory.receiveDialog.minQuantityLabel')}
          icon={Boxes}
          type="number"
          min="0"
          value={minQuantity}
          onChange={(e) => setMinQuantity(e.target.value)}
          placeholder="0"
          required
        />
        <Select
          label={t('inventory.receiveDialog.statusLabel')}
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          options={statusOptions}
        />
      </form>
    </Dialog>
  )
}

export default ReceiveStockDialog
