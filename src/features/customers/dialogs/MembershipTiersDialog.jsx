import React, { useState } from 'react'
import { Check, ListFilter } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Select from '../../../components/ui/Select'
import Button from '../../../components/ui/Button'

const MembershipTiersDialog = ({ open, onClose, initialTier = 'all', onApply }) => {
  const [tier, setTier] = useState(initialTier)

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="កម្រិតសមាជិក"
      subtitle="ជ្រើសកម្រិតសមាជិកសម្រាប់ត្រងបញ្ជី"
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            បោះបង់
          </Button>
          <Button
            variant="primary"
            onClick={() => {
              onApply?.(tier)
              onClose?.()
            }}
            className="flex-1"
          >
            <Check className="h-4 w-4" strokeWidth={1.8} />
            <span>អនុវត្ត</span>
          </Button>
        </>
      }
    >
      <Select
        label="កម្រិតសមាជិក"
        icon={ListFilter}
        value={tier}
        onChange={(e) => setTier(e.target.value)}
        options={[
          { value: 'all', label: 'កម្រិតទាំងអស់' },
          { value: 'gold', label: 'មាស' },
          { value: 'silver', label: 'ប្រាក់' },
          { value: 'basic', label: 'មូលដ្ឋាន' },
        ]}
      />
    </Dialog>
  )
}

export default MembershipTiersDialog
