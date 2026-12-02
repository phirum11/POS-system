import React, { useState } from 'react'
import { Package, Plus, Scale } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Input from '../../../components/ui/Input'
import Button from '../../../components/ui/Button'
import { useCurrency } from '../../../hooks/useCurrency'
import { useI18n } from '../../../i18n'

const WeightSaleDialog = ({ open, onClose, onAddWeighted }) => {
  const { formatKHR } = useCurrency()
  const { t } = useI18n()
  const [itemName, setItemName] = useState('')
  const [weightKg, setWeightKg] = useState('')
  const [pricePerKg, setPricePerKg] = useState('')

  const numericWeight = Number(weightKg) || 0
  const numericPrice = Number(pricePerKg) || 0
  const total = Math.round(numericWeight * numericPrice)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!itemName.trim() || numericWeight <= 0 || numericPrice <= 0) return
    onAddWeighted?.({
      id: `weight-${Date.now()}`,
      name: itemName.trim(),
      price: numericPrice,
      unitKey: 'common.kilogram',
      options: { quantity: numericWeight, unitKey: 'common.kilogram' },
    })
    setItemName('')
    setWeightKg('')
    setPricePerKg('')
    onClose?.()
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={t('register.weightDialog.title')}
      subtitle={t('register.weightDialog.subtitle')}
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            {t('common.cancel')}
          </Button>
          <Button
            type="submit"
            form="weight-sale-form"
            variant="primary"
            disabled={total <= 0 || !itemName.trim()}
            className="flex-1"
          >
            <Plus className="h-4 w-4" strokeWidth={1.8} />
            <span>{t('register.weightDialog.addWithPrice', { price: formatKHR(total) })}</span>
          </Button>
        </>
      }
    >
      <form id="weight-sale-form" onSubmit={handleSubmit} className="space-y-3">
        <Input
          label={t('register.weightDialog.itemLabel')}
          icon={Package}
          value={itemName}
          onChange={(e) => setItemName(e.target.value)}
          placeholder={t('register.weightDialog.itemPlaceholder')}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input
            label={t('register.weightDialog.weightLabel')}
            icon={Scale}
            type="number"
            step="0.001"
            min="0"
            value={weightKg}
            onChange={(e) => setWeightKg(e.target.value)}
            placeholder="0.000"
          />
          <Input
            label={t('register.weightDialog.pricePerKgLabel')}
            type="number"
            min="0"
            value={pricePerKg}
            onChange={(e) => setPricePerKg(e.target.value)}
            placeholder="0 ៛"
          />
        </div>
      </form>
    </Dialog>
  )
}

export default WeightSaleDialog
