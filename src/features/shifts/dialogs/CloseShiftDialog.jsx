import React, { useState } from 'react'
import { Banknote, Check, Wallet } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Input from '../../../components/ui/Input'
import Button from '../../../components/ui/Button'
import { useCurrency } from '../../../hooks/useCurrency'
import { useI18n } from '../../../i18n'

const CloseShiftDialog = ({ open, onClose, expectedCash = 0, onConfirm }) => {
  const { formatKHR } = useCurrency()
  const { t } = useI18n()
  const [countedCash, setCountedCash] = useState('')

  const countedNum = Number(countedCash) || 0
  const difference = countedNum - expectedCash

  const handleSubmit = (e) => {
    e.preventDefault()
    onConfirm?.({ countedCash: countedNum })
    setCountedCash('')
    onClose?.()
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={t('shifts.closeDialog.title')}
      subtitle={t('shifts.closeDialog.subtitle')}
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            {t('common.cancel')}
          </Button>
          <Button type="submit" form="close-shift-form" variant="primary" className="flex-1">
            <Check className="h-4 w-4" strokeWidth={1.8} />
            <span>{t('shifts.closeDialog.confirm')}</span>
          </Button>
        </>
      }
    >
      <form id="close-shift-form" onSubmit={handleSubmit} className="space-y-3">
        <Input
          label={t('shifts.closeDialog.expectedLabel')}
          icon={Wallet}
          readOnly
          value={formatKHR(expectedCash)}
        />
        <Input
          label={t('shifts.closeDialog.countedLabel')}
          icon={Banknote}
          type="number"
          min="0"
          value={countedCash}
          onChange={(e) => setCountedCash(e.target.value)}
          placeholder="0 ៛"
        />
        <Input
          label={t('shifts.closeDialog.diffLabel')}
          icon={Check}
          readOnly
          value={formatKHR(difference)}
        />
      </form>
    </Dialog>
  )
}

export default CloseShiftDialog
