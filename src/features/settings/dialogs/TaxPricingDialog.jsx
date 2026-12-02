import React, { useState } from 'react'
import { Banknote, Check, Tag, Users } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Input from '../../../components/ui/Input'
import Button from '../../../components/ui/Button'
import { useI18n } from '../../../i18n'

const TaxPricingDialog = ({ open, onClose, initialValue, onSave }) => {
  const { t } = useI18n()
  const [taxMode, setTaxMode] = useState(initialValue?.taxMode || '')
  const [rounding, setRounding] = useState(initialValue?.rounding || '')
  const [discountPermission, setDiscountPermission] = useState(initialValue?.discountPermission || '')

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave?.({ taxMode: taxMode.trim(), rounding: rounding.trim(), discountPermission: discountPermission.trim() })
    onClose?.()
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={t('settings.taxPricing.title')}
      subtitle={t('settings.taxPricing.dialogSubtitle')}
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            {t('common.cancel')}
          </Button>
          <Button type="submit" form="tax-pricing-form" variant="primary" className="flex-1">
            <Check className="h-4 w-4" strokeWidth={1.8} />
            <span>{t('common.save')}</span>
          </Button>
        </>
      }
    >
      <form id="tax-pricing-form" onSubmit={handleSubmit} className="space-y-3">
        <Input
          label={t('settings.taxPricing.taxLabel')}
          icon={Tag}
          value={taxMode}
          onChange={(e) => setTaxMode(e.target.value)}
          placeholder={t('settings.taxPricing.taxPlaceholder')}
        />
        <Input
          label={t('settings.taxPricing.roundingLabel')}
          icon={Banknote}
          value={rounding}
          onChange={(e) => setRounding(e.target.value)}
          placeholder={t('settings.taxPricing.roundingPlaceholder')}
        />
        <Input
          label={t('settings.taxPricing.discountLabel')}
          icon={Users}
          value={discountPermission}
          onChange={(e) => setDiscountPermission(e.target.value)}
          placeholder={t('settings.taxPricing.discountPlaceholder')}
        />
      </form>
    </Dialog>
  )
}

export default TaxPricingDialog
