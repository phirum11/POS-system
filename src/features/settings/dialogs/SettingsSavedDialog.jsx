import React from 'react'
import ConfirmDialog from '../../../components/shared/ConfirmDialog'
import { useI18n } from '../../../i18n'

const SettingsSavedDialog = ({ open, onClose }) => {
  const { t } = useI18n()

  return (
    <ConfirmDialog
      open={open}
      onClose={onClose}
      onConfirm={onClose}
      title={t('settings.savedDialog.title')}
      description={t('settings.savedDialog.description')}
      confirmLabel={t('common.ok')}
    />
  )
}

export default SettingsSavedDialog
