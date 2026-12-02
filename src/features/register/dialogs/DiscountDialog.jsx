import React, { useState } from 'react'
import { Check, Tag } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Tabs from '../../../components/ui/Tabs'
import Input from '../../../components/ui/Input'
import Button from '../../../components/ui/Button'
import { useI18n } from '../../../i18n'

const DiscountDialog = ({ open, onClose, initialDiscount, onSave }) => {
  const { t } = useI18n()
  const [mode, setMode] = useState(initialDiscount?.type || 'amount')
  const [value, setValue] = useState(initialDiscount?.value ? String(initialDiscount.value) : '')

  const discountModes = [
    { id: 'amount', label: t('register.discountDialog.modeAmount') },
    { id: 'percent', label: t('register.discountDialog.modePercent') },
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave?.({ type: mode, value: Number(value) || 0 })
    onClose?.()
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={t('register.discountDialog.title')}
      subtitle={t('register.discountDialog.subtitle')}
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            {t('common.cancel')}
          </Button>
          <Button type="submit" form="discount-form" variant="primary" className="flex-1">
            <Check className="h-4 w-4" strokeWidth={1.8} />
            <span>{t('common.save')}</span>
          </Button>
        </>
      }
    >
      <form id="discount-form" onSubmit={handleSubmit} className="space-y-4">
        <Tabs items={discountModes} activeKey={mode} onChange={setMode} variant="soft" />
        <Input
          label={
            mode === 'percent'
              ? t('register.discountDialog.labelPercent')
              : t('register.discountDialog.labelAmount')
          }
          icon={Tag}
          type="number"
          min="0"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={mode === 'percent' ? '0 %' : '0 ៛'}
        />
      </form>
    </Dialog>
  )
}

export default DiscountDialog
