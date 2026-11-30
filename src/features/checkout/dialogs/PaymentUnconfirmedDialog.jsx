import React from 'react'
import ConfirmDialog from '../../../components/shared/ConfirmDialog'

const PaymentUnconfirmedDialog = ({ open, onClose, onRetryMethod }) => {
  return (
    <ConfirmDialog
      open={open}
      onClose={onClose}
      onConfirm={onRetryMethod}
      title="ការទូទាត់មិនទាន់បានបញ្ជាក់"
      description="ពិនិត្យការទូទាត់នៅធនាគារ មុនពេលសាកល្បងម្តងទៀត។"
      confirmLabel="ជ្រើសវិធីបង់ប្រាក់"
    />
  )
}

export default PaymentUnconfirmedDialog
