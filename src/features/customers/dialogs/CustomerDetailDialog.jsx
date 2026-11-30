import React from 'react'
import { Phone, Star, User } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Input from '../../../components/ui/Input'
import Button from '../../../components/ui/Button'
import { useCurrency } from '../../../hooks/useCurrency'

const CustomerDetailDialog = ({ open, onClose, customer }) => {
  const { formatKHR } = useCurrency()
  if (!customer) return null

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={customer.name}
      subtitle={`ចំណាយសរុប ${formatKHR(customer.totalSpent || 0)}`}
      footer={
        <Button variant="primary" onClick={onClose} className="w-full">
          បិទ
        </Button>
      }
    >
      <Input label="ឈ្មោះ" icon={User} readOnly value={customer.name || ''} />
      <Input label="លេខទូរស័ព្ទ" icon={Phone} readOnly value={customer.phone || ''} />
      <Input label="ពិន្ទុសមាជិក" icon={Star} readOnly value={`${customer.points ?? 0} ពិន្ទុ`} />
    </Dialog>
  )
}

export default CustomerDetailDialog
