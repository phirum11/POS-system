import React, { useState } from 'react'
import { FileText, Package, Plus } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Input from '../../../components/ui/Input'
import Button from '../../../components/ui/Button'
import Tabs from '../../../components/ui/Tabs'
import { useCurrency } from '../../../hooks/useCurrency'
import { useI18n } from '../../../i18n'

const SWEETNESS_LEVELS = [
  { id: '0%', label: '0%' },
  { id: '50%', label: '50%' },
  { id: '100%', label: '100%' },
]

const ProductOptionsDialog = ({ open, onClose, product, onAdd }) => {
  const { formatKHR } = useCurrency()
  const { t } = useI18n()
  const [sweetness, setSweetness] = useState('50%')
  const [ice, setIce] = useState('normal')
  const [note, setNote] = useState('')

  if (!product) return null

  const iceLevels = [
    { id: 'normal', label: t('register.optionsDialog.iceNormal') },
    { id: 'less', label: t('register.optionsDialog.iceLess') },
  ]

  const handleConfirm = () => {
    onAdd?.(product, { sweetness, ice, note: note.trim(), quantity: 1 })
    setNote('')
    onClose?.()
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={product.name}
      subtitle={t('register.optionsDialog.subtitle')}
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            {t('common.cancel')}
          </Button>
          <Button variant="primary" onClick={handleConfirm} className="flex-1">
            <Plus className="h-4 w-4" strokeWidth={1.8} />
            <span>{t('register.optionsDialog.addWithPrice', { price: formatKHR(product.price) })}</span>
          </Button>
        </>
      }
    >
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="h-32 w-full sm:w-44 shrink-0 overflow-hidden rounded-[14px] bg-[var(--color-subtle)] flex items-center justify-center">
          {product.image ? (
            <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
          ) : (
            <Package className="h-8 w-8 text-[var(--color-quiet)]" />
          )}
        </div>

        <div className="flex-1 space-y-3">
          <div>
            <p className="mb-1.5 text-xs font-medium text-[var(--color-muted)]">
              {t('register.optionsDialog.sweetness')}
            </p>
            <Tabs items={SWEETNESS_LEVELS} activeKey={sweetness} onChange={setSweetness} variant="soft" />
          </div>
          <div>
            <p className="mb-1.5 text-xs font-medium text-[var(--color-muted)]">
              {t('register.optionsDialog.ice')}
            </p>
            <Tabs items={iceLevels} activeKey={ice} onChange={setIce} variant="soft" />
          </div>
        </div>
      </div>

      <Input
        label={t('register.optionsDialog.noteLabel')}
        icon={FileText}
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder={t('register.optionsDialog.notePlaceholder')}
      />
    </Dialog>
  )
}

export default ProductOptionsDialog
