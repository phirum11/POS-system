import React, { useState } from 'react'
import { Check, ListFilter } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Select from '../../../components/ui/Select'
import Button from '../../../components/ui/Button'
import { useI18n } from '../../../i18n'

const TransactionFilterDialog = ({ open, onClose, initialMethod = 'all', onApply }) => {
  const { t } = useI18n()
  const [paymentMethod, setPaymentMethod] = useState(initialMethod)

  const handleApply = () => {
    onApply?.({ paymentMethod })
    onClose?.()
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={t('transactions.filterDialog.title')}
      subtitle={t('transactions.filterDialog.subtitle')}
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            {t('common.cancel')}
          </Button>
          <Button variant="primary" onClick={handleApply} className="flex-1">
            <Check className="h-4 w-4" strokeWidth={1.8} />
            <span>{t('common.apply')}</span>
          </Button>
        </>
      }
    >
      <Select
        label={t('transactions.filterDialog.label')}
        icon={ListFilter}
        value={paymentMethod}
        onChange={(e) => setPaymentMethod(e.target.value)}
        options={[
          { value: 'all', label: t('paymentMethods.all') },
          { value: 'khqr', label: t('paymentMethods.khqr') },
          { value: 'cash', label: t('paymentMethods.cash') },
          { value: 'card', label: t('paymentMethods.card') },
          { value: 'split', label: t('paymentMethods.split') },
        ]}
      />
    </Dialog>
  )
}

export default TransactionFilterDialog
