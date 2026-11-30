import React, { useState } from 'react'
import { Check, LayoutGrid, Store } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Input from '../../../components/ui/Input'
import Button from '../../../components/ui/Button'

const StoreInfoDialog = ({ open, onClose, initialValue, onSave }) => {
  const [name, setName] = useState(initialValue?.name || '')
  const [businessType, setBusinessType] = useState(initialValue?.businessType || '')
  const [branchSummary, setBranchSummary] = useState(initialValue?.branchSummary || '')

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave?.({
      name: name.trim(),
      businessType: businessType.trim(),
      branchSummary: branchSummary.trim(),
    })
    onClose?.()
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="ព័ត៌មានហាង"
      subtitle="កំណត់មុខងារតាមប្រភេទអាជីវកម្ម"
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            បោះបង់
          </Button>
          <Button type="submit" form="store-info-form" variant="primary" className="flex-1">
            <Check className="h-4 w-4" strokeWidth={1.8} />
            <span>រក្សាទុក</span>
          </Button>
        </>
      }
    >
      <form id="store-info-form" onSubmit={handleSubmit} className="space-y-3">
        <Input
          label="ឈ្មោះហាង"
          icon={Store}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="បញ្ចូលឈ្មោះហាង"
        />
        <Input
          label="ប្រភេទអាជីវកម្ម"
          icon={LayoutGrid}
          value={businessType}
          onChange={(e) => setBusinessType(e.target.value)}
          placeholder="លក់រាយ / ហាងកាហ្វេ / ភោជនីយដ្ឋាន"
        />
        <Input
          label="សាខា"
          icon={Store}
          value={branchSummary}
          onChange={(e) => setBranchSummary(e.target.value)}
          placeholder="ឈ្មោះសាខា"
        />
      </form>
    </Dialog>
  )
}

export default StoreInfoDialog
