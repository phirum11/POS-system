import React from 'react'
import { Check } from 'lucide-react'
import Dialog from '../ui/Dialog'
import Button from '../ui/Button'

const ConfirmDialog = ({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel = 'បញ្ជាក់',
  cancelLabel = 'បោះបង់',
  confirmIcon: ConfirmIcon = Check,
  confirmVariant = 'primary',
}) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={title}
      subtitle={description}
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            {cancelLabel}
          </Button>
          <Button variant={confirmVariant} onClick={onConfirm} className="flex-1">
            {ConfirmIcon ? <ConfirmIcon className="h-4 w-4" strokeWidth={1.8} /> : null}
            <span>{confirmLabel}</span>
          </Button>
        </>
      }
    />
  )
}

export default ConfirmDialog
