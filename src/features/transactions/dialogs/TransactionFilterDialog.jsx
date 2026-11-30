import React, { useState } from 'react'
import { Check, ListFilter } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Select from '../../../components/ui/Select'
import Button from '../../../components/ui/Button'

const TransactionFilterDialog = ({ open, onClose, initialMethod = 'all', onApply }) => {
  const [paymentMethod, setPaymentMethod] = useState(initialMethod)

  const handleApply = () => {
    onApply?.({ paymentMethod })
    onClose?.()
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="តម្រងប្រតិបត្តិការ"
      subtitle="កំណត់តម្រងតាមវិធីបង់ប្រាក់"
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            បោះបង់
          </Button>
          <Button variant="primary" onClick={handleApply} className="flex-1">
            <Check className="h-4 w-4" strokeWidth={1.8} />
            <span>អនុវត្ត</span>
          </Button>
        </>
      }
    >
      <Select
        label="វិធីបង់ប្រាក់"
        icon={ListFilter}
        value={paymentMethod}
        onChange={(e) => setPaymentMethod(e.target.value)}
        options={[
          { value: 'all', label: 'វិធីបង់ប្រាក់ទាំងអស់' },
          { value: 'khqr', label: 'KHQR' },
          { value: 'cash', label: 'សាច់ប្រាក់' },
          { value: 'card', label: 'កាត' },
          { value: 'split', label: 'បង់រួម' },
        ]}
      />
    </Dialog>
  )
}

export default TransactionFilterDialog
