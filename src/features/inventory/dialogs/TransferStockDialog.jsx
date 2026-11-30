import React, { useState } from 'react'
import { Check, Package, Store } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Input from '../../../components/ui/Input'
import Button from '../../../components/ui/Button'

const TransferStockDialog = ({ open, onClose, onConfirm }) => {
  const [fromBranch, setFromBranch] = useState('')
  const [toBranch, setToBranch] = useState('')
  const [itemSummary, setItemSummary] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!fromBranch.trim() || !toBranch.trim() || !itemSummary.trim()) return
    onConfirm?.({
      id: `tr-${Date.now()}`,
      code: `TR-${String(Date.now()).slice(-4)}`,
      fromBranch: fromBranch.trim(),
      toBranch: toBranch.trim(),
      itemSummary: itemSummary.trim(),
      statusLabel: 'បានផ្ទេរ',
    })
    setFromBranch('')
    setToBranch('')
    setItemSummary('')
    onClose?.()
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="ផ្ទេរស្តុក"
      subtitle="ផ្ទេរទំនិញរវាងសាខា"
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            បោះបង់
          </Button>
          <Button type="submit" form="transfer-stock-form" variant="primary" className="flex-1">
            <Check className="h-4 w-4" strokeWidth={1.8} />
            <span>បញ្ជាក់ផ្ទេរ</span>
          </Button>
        </>
      }
    >
      <form id="transfer-stock-form" onSubmit={handleSubmit} className="space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input
            label="ពីសាខា"
            icon={Store}
            value={fromBranch}
            onChange={(e) => setFromBranch(e.target.value)}
            placeholder="សាខាដើម"
          />
          <Input
            label="ទៅសាខា"
            icon={Store}
            value={toBranch}
            onChange={(e) => setToBranch(e.target.value)}
            placeholder="សាខាគោលដៅ"
          />
        </div>
        <Input
          label="ទំនិញ និងចំនួន"
          icon={Package}
          value={itemSummary}
          onChange={(e) => setItemSummary(e.target.value)}
          placeholder="ឧ. ផលិតផល × ចំនួន"
        />
      </form>
    </Dialog>
  )
}

export default TransferStockDialog
