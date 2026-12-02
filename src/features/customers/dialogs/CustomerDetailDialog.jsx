import React from 'react'
import { Phone, Star, User } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Input from '../../../components/ui/Input'
import Button from '../../../components/ui/Button'
import { useCurrency } from '../../../hooks/useCurrency'
import { useI18n } from '../../../i18n'

const CustomerDetailDialog = ({ open, onClose, customer }) => {
  const { formatKHR } = useCurrency()
  const { t } = useI18n()
  if (!customer) return null

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={customer.name}
      subtitle={t('customers.detailDialog.subtitle', { amount: formatKHR(customer.totalSpent || 0) })}
      footer={
        <Button variant="primary" onClick={onClose} className="w-full">
          {t('common.close')}
        </Button>
      }
    >
      <Input label={t('customers.detailDialog.nameLabel')} icon={User} readOnly value={customer.name || ''} />
      <Input label={t('customers.detailDialog.phoneLabel')} icon={Phone} readOnly value={customer.phone || ''} />
      <Input
        label={t('customers.detailDialog.pointsLabel')}
        icon={Star}
        readOnly
        value={t('common.points', { count: customer.points ?? 0 })}
      />
    </Dialog>
  )
}

export default CustomerDetailDialog
