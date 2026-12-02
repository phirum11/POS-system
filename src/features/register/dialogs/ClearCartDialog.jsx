import React from 'react'
import { Trash2 } from 'lucide-react'
import ConfirmDialog from '../../../components/shared/ConfirmDialog'
import { useI18n } from '../../../i18n'

const ClearCartDialog = ({ open, onClose, onConfirm }) => {
  const { t } = useI18n()

  return (
    <ConfirmDialog
      open={open}
      onClose={onClose}
      onConfirm={onConfirm}
      title={t('register.clearCartDialog.title')}
      description={t('register.clearCartDialog.description')}
      confirmLabel={t('register.clearCartDialog.confirm')}
      confirmIcon={Trash2}
    />
  )
}

export default ClearCartDialog
