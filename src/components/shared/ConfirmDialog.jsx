import React from 'react'
import { Check } from 'lucide-react'
import Dialog from '../ui/Dialog'
import Button from '../ui/Button'
import { useI18n } from '../../i18n'

const ConfirmDialog = ({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel,
  cancelLabel,
  confirmIcon: ConfirmIcon = Check,
  confirmVariant = 'primary',
}) => {
  const { t } = useI18n()

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={title}
      subtitle={description}
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            {cancelLabel ?? t('common.cancel')}
          </Button>
          <Button variant={confirmVariant} onClick={onConfirm} className="flex-1">
            {ConfirmIcon ? <ConfirmIcon className="h-4 w-4" strokeWidth={1.8} /> : null}
            <span>{confirmLabel ?? t('common.confirm')}</span>
          </Button>
        </>
      }
    />
  )
}

export default ConfirmDialog
