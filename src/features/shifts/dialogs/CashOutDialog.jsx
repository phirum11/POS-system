import React, { useState } from 'react'
import { Check, FileText, Minus } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Input from '../../../components/ui/Input'
import Button from '../../../components/ui/Button'

const CashOutDialog = ({ open, onClose, onConfirm }) => {
  const [amount, setAmount] = useState('')
  const [note, setNote] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const num = Number(amount) || 0
    if (num <= 0) return
    onConfirm?.({ type: 'out', amount: num, note: note.trim() })
    setAmount('')
    setNote('')
    onClose?.()
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="ប្រាក់ចេញពីថតលុយ"
      subtitle="កត់ត្រាការដកសាច់ប្រាក់ចេញពីថតលុយ"
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            បោះបង់
          </Button>
          <Button type="submit" form="cash-out-form" variant="primary" className="flex-1">
            <Check className="h-4 w-4" strokeWidth={1.8} />
            <span>រក្សាទុក</span>
          </Button>
        </>
      }
    >
      <form id="cash-out-form" onSubmit={handleSubmit} className="space-y-3">
        <Input
          label="ចំនួនប្រាក់"
          icon={Minus}
          type="number"
          min="0"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="0 ៛"
        />
        <Input
          label="កំណត់សម្គាល់"
          icon={FileText}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="ឧ. ទិញសម្ភារៈ"
        />
      </form>
    </Dialog>
  )
}

export default CashOutDialog
