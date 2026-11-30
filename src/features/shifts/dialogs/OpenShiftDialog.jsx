import React, { useState } from 'react'
import { Check, User, Wallet } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Input from '../../../components/ui/Input'
import Button from '../../../components/ui/Button'

const OpenShiftDialog = ({ open, onClose, onConfirm }) => {
  const [openingCash, setOpeningCash] = useState('')
  const [cashierName, setCashierName] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    onConfirm?.({
      openingCash: Number(openingCash) || 0,
      cashierName: cashierName.trim(),
    })
    setOpeningCash('')
    setCashierName('')
    onClose?.()
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="បើកវេនថ្មី"
      subtitle="កំណត់ប្រាក់ដើមក្នុងថតលុយមុនចាប់ផ្តើមលក់"
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            បោះបង់
          </Button>
          <Button type="submit" form="open-shift-form" variant="primary" className="flex-1">
            <Check className="h-4 w-4" strokeWidth={1.8} />
            <span>បើកវេនថ្មី</span>
          </Button>
        </>
      }
    >
      <form id="open-shift-form" onSubmit={handleSubmit} className="space-y-3">
        <Input
          label="សាច់ប្រាក់ដើម"
          icon={Wallet}
          type="number"
          min="0"
          value={openingCash}
          onChange={(e) => setOpeningCash(e.target.value)}
          placeholder="0 ៛"
        />
        <Input
          label="អ្នកគិតលុយ"
          icon={User}
          value={cashierName}
          onChange={(e) => setCashierName(e.target.value)}
          placeholder="ឈ្មោះអ្នកគិតលុយ"
        />
      </form>
    </Dialog>
  )
}

export default OpenShiftDialog
