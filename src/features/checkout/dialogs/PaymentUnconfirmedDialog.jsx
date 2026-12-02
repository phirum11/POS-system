import React from 'react'
import ConfirmDialog from '../../../components/shared/ConfirmDialog'
import { useI18n } from '../../../i18n'

const PaymentUnconfirmedDialog = ({ open, onClose, onRetryMethod }) => {
  const { t } = useI18n()

  return (
    <ConfirmDialog
      open={open}
      onClose={onClose}
      onConfirm={onRetryMethod}
      title={t('checkout.unconfirmedTitle')}
      description={t('checkout.unconfirmedDesc')}
      confirmLabel={t('checkout.unconfirmedBtn')}
    />
  )
}

export default PaymentUnconfirmedDialog
