import React, { useState } from 'react'
import { Check, Tag } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Tabs from '../../../components/ui/Tabs'
import Input from '../../../components/ui/Input'
import Button from '../../../components/ui/Button'

const DISCOUNT_MODES = [
  { id: 'amount', label: 'ចំនួនប្រាក់' },
  { id: 'percent', label: 'ភាគរយ' },
]

const DiscountDialog = ({ open, onClose, initialDiscount, onSave }) => {
  const [mode, setMode] = useState(initialDiscount?.type || 'amount')
  const [value, setValue] = useState(initialDiscount?.value ? String(initialDiscount.value) : '')

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave?.({ type: mode, value: Number(value) || 0 })
    onClose?.()
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="បញ្ចុះតម្លៃ"
      subtitle="ជ្រើសតាមចំនួនប្រាក់ ឬភាគរយ"
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            បោះបង់
          </Button>
          <Button type="submit" form="discount-form" variant="primary" className="flex-1">
            <Check className="h-4 w-4" strokeWidth={1.8} />
            <span>រក្សាទុក</span>
          </Button>
        </>
      }
    >
      <form id="discount-form" onSubmit={handleSubmit} className="space-y-4">
        <Tabs items={DISCOUNT_MODES} activeKey={mode} onChange={setMode} variant="soft" />
        <Input
          label={mode === 'percent' ? 'ភាគរយបញ្ចុះតម្លៃ (%)' : 'ចំនួនបញ្ចុះតម្លៃ (៛)'}
          icon={Tag}
          type="number"
          min="0"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={mode === 'percent' ? '0 %' : '0 ៛'}
        />
      </form>
    </Dialog>
  )
}

export default DiscountDialog
