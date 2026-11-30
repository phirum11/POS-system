import React from 'react'
import { Trash2 } from 'lucide-react'
import ConfirmDialog from '../../../components/shared/ConfirmDialog'

const ClearCartDialog = ({ open, onClose, onConfirm }) => {
  return (
    <ConfirmDialog
      open={open}
      onClose={onClose}
      onConfirm={onConfirm}
      title="សម្អាតកន្ត្រក"
      description="ទំនិញទាំងអស់ក្នុងកន្ត្រកនឹងត្រូវលុប។ អ្នកអាចរក្សាទុកវិក្កយបត្រនេះបាន។"
      confirmLabel="សម្អាតកន្ត្រក"
      confirmIcon={Trash2}
    />
  )
}

export default ClearCartDialog
