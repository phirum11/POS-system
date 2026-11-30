import React, { useState } from 'react'
import { Banknote, Check, Wallet } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Input from '../../../components/ui/Input'
import Button from '../../../components/ui/Button'
import { useCurrency } from '../../../hooks/useCurrency'

const CloseShiftDialog = ({ open, onClose, expectedCash = 0, onConfirm }) => {
  const { formatKHR } = useCurrency()
  const [countedCash, setCountedCash] = useState('')

  const countedNum = Number(countedCash) || 0
  const difference = countedNum - expectedCash

  const handleSubmit = (e) => {
    e.preventDefault()
    onConfirm?.({ countedCash: countedNum })
    setCountedCash('')
    onClose?.()
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="បិទវេន"
      subtitle="រាប់សាច់ប្រាក់ និងផ្ទៀងផ្ទាត់មុនបិទវេន"
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            បោះបង់
          </Button>
          <Button type="submit" form="close-shift-form" variant="primary" className="flex-1">
            <Check className="h-4 w-4" strokeWidth={1.8} />
            <span>បញ្ជាក់បិទវេន</span>
          </Button>
        </>
      }
    >
      <form id="close-shift-form" onSubmit={handleSubmit} className="space-y-3">
        <Input label="សាច់ប្រាក់រំពឹងទុក" icon={Wallet} readOnly value={formatKHR(expectedCash)} />
        <Input
          label="សាច់ប្រាក់រាប់បាន"
          icon={Banknote}
          type="number"
          min="0"
          value={countedCash}
          onChange={(e) => setCountedCash(e.target.value)}
          placeholder="0 ៛"
        />
        <Input label="ភាពខុសគ្នា" icon={Check} readOnly value={formatKHR(difference)} />
      </form>
    </Dialog>
  )
}

export default CloseShiftDialog
