import React, { useState } from 'react'
import { Check, Package, Store } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Input from '../../../components/ui/Input'
import Button from '../../../components/ui/Button'
import { useI18n } from '../../../i18n'

const TransferStockDialog = ({ open, onClose, onConfirm }) => {
  const { t } = useI18n()
  const [fromBranch, setFromBranch] = useState('')
  const [toBranch, setToBranch] = useState('')
  const [itemSummary, setItemSummary] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!fromBranch.trim() || !toBranch.trim() || !itemSummary.trim()) return
    onConfirm?.({
      id: `tr-${Date.now()}`,
      code: `TR-${String(Date.now()).slice(-4)}`,
      fromBranch: fromBranch.trim(),
      toBranch: toBranch.trim(),
      itemSummary: itemSummary.trim(),
      status: 'transferred',
    })
    setFromBranch('')
    setToBranch('')
    setItemSummary('')
    onClose?.()
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={t('inventory.transferDialog.title')}
      subtitle={t('inventory.transferDialog.subtitle')}
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            {t('common.cancel')}
          </Button>
          <Button type="submit" form="transfer-stock-form" variant="primary" className="flex-1">
            <Check className="h-4 w-4" strokeWidth={1.8} />
            <span>{t('inventory.transferDialog.confirm')}</span>
          </Button>
        </>
      }
    >
      <form id="transfer-stock-form" onSubmit={handleSubmit} className="space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input
            label={t('inventory.transferDialog.fromLabel')}
            icon={Store}
            value={fromBranch}
            onChange={(e) => setFromBranch(e.target.value)}
            placeholder={t('inventory.transferDialog.fromPlaceholder')}
          />
          <Input
            label={t('inventory.transferDialog.toLabel')}
            icon={Store}
            value={toBranch}
            onChange={(e) => setToBranch(e.target.value)}
            placeholder={t('inventory.transferDialog.toPlaceholder')}
          />
        </div>
        <Input
          label={t('inventory.transferDialog.itemsLabel')}
          icon={Package}
          value={itemSummary}
          onChange={(e) => setItemSummary(e.target.value)}
          placeholder={t('inventory.transferDialog.itemsPlaceholder')}
        />
      </form>
    </Dialog>
  )
}

export default TransferStockDialog
