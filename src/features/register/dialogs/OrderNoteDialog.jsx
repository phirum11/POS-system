import React, { useState } from 'react'
import { Check, FileText } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Input from '../../../components/ui/Input'
import Button from '../../../components/ui/Button'
import { useI18n } from '../../../i18n'

const OrderNoteDialog = ({ open, onClose, initialNote = '', onSave }) => {
  const { t } = useI18n()
  const [note, setNote] = useState(initialNote)

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave?.(note.trim())
    onClose?.()
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={t('register.noteDialog.title')}
      subtitle={t('register.noteDialog.subtitle')}
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            {t('common.cancel')}
          </Button>
          <Button type="submit" form="order-note-form" variant="primary" className="flex-1">
            <Check className="h-4 w-4" strokeWidth={1.8} />
            <span>{t('common.save')}</span>
          </Button>
        </>
      }
    >
      <form id="order-note-form" onSubmit={handleSubmit}>
        <Input
          label={t('register.noteDialog.label')}
          icon={FileText}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder={t('register.noteDialog.placeholder')}
        />
      </form>
    </Dialog>
  )
}

export default OrderNoteDialog
