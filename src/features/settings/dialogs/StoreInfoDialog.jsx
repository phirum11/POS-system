import React, { useState } from 'react'
import { Check, LayoutGrid, Store } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Input from '../../../components/ui/Input'
import Button from '../../../components/ui/Button'
import { useI18n } from '../../../i18n'

const StoreInfoDialog = ({ open, onClose, initialValue, onSave }) => {
  const { t } = useI18n()
  const [name, setName] = useState(initialValue?.name || '')
  const [businessType, setBusinessType] = useState(initialValue?.businessType || '')
  const [branchSummary, setBranchSummary] = useState(initialValue?.branchSummary || '')

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave?.({
      name: name.trim(),
      businessType: businessType.trim(),
      branchSummary: branchSummary.trim(),
    })
    onClose?.()
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={t('settings.storeInfo.title')}
      subtitle={t('settings.storeInfo.dialogSubtitle')}
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            {t('common.cancel')}
          </Button>
          <Button type="submit" form="store-info-form" variant="primary" className="flex-1">
            <Check className="h-4 w-4" strokeWidth={1.8} />
            <span>{t('common.save')}</span>
          </Button>
        </>
      }
    >
      <form id="store-info-form" onSubmit={handleSubmit} className="space-y-3">
        <Input
          label={t('settings.storeInfo.nameLabel')}
          icon={Store}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={t('settings.storeInfo.namePlaceholder')}
        />
        <Input
          label={t('settings.storeInfo.typeLabel')}
          icon={LayoutGrid}
          value={businessType}
          onChange={(e) => setBusinessType(e.target.value)}
          placeholder={t('settings.storeInfo.typePlaceholder')}
        />
        <Input
          label={t('settings.storeInfo.branchLabel')}
          icon={Store}
          value={branchSummary}
          onChange={(e) => setBranchSummary(e.target.value)}
          placeholder={t('settings.storeInfo.branchPlaceholder')}
        />
      </form>
    </Dialog>
  )
}

export default StoreInfoDialog
