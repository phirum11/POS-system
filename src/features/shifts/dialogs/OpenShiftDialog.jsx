import React, { useState } from 'react'
import { Check, User, Wallet } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Input from '../../../components/ui/Input'
import Button from '../../../components/ui/Button'
import { useI18n } from '../../../i18n'

const OpenShiftDialog = ({ open, onClose, onConfirm }) => {
  const { t } = useI18n()
  const [openingCash, setOpeningCash] = useState('')
  const [cashierName, setCashierName] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    onConfirm?.({
      openingCash: Number(openingCash) || 0,
      cashierName: cashierName.trim(),
    })
    setOpeningCash('')
    setCashierName('')
    onClose?.()
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={t('shifts.openDialog.title')}
      subtitle={t('shifts.openDialog.subtitle')}
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            {t('common.cancel')}
          </Button>
          <Button type="submit" form="open-shift-form" variant="primary" className="flex-1">
            <Check className="h-4 w-4" strokeWidth={1.8} />
            <span>{t('shifts.openDialog.confirm')}</span>
          </Button>
        </>
      }
    >
      <form id="open-shift-form" onSubmit={handleSubmit} className="space-y-3">
        <Input
          label={t('shifts.openDialog.cashLabel')}
          icon={Wallet}
          type="number"
          min="0"
          value={openingCash}
          onChange={(e) => setOpeningCash(e.target.value)}
          placeholder="0 ៛"
        />
        <Input
          label={t('shifts.openDialog.cashierLabel')}
          icon={User}
          value={cashierName}
          onChange={(e) => setCashierName(e.target.value)}
          placeholder={t('shifts.openDialog.cashierPlaceholder')}
        />
      </form>
    </Dialog>
  )
}

export default OpenShiftDialog
