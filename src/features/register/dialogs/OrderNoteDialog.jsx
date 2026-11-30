import React, { useState } from 'react'
import { Check, FileText } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Input from '../../../components/ui/Input'
import Button from '../../../components/ui/Button'

const OrderNoteDialog = ({ open, onClose, initialNote = '', onSave }) => {
  const [note, setNote] = useState(initialNote)

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave?.(note.trim())
    onClose?.()
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="ចំណាំលើការបញ្ជាទិញ"
      subtitle="ចំណាំនេះបង្ហាញនៅលើវិក្កយបត្រ និងប័ណ្ណផ្ទះបាយ"
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            បោះបង់
          </Button>
          <Button type="submit" form="order-note-form" variant="primary" className="flex-1">
            <Check className="h-4 w-4" strokeWidth={1.8} />
            <span>រក្សាទុក</span>
          </Button>
        </>
      }
    >
      <form id="order-note-form" onSubmit={handleSubmit}>
        <Input
          label="ចំណាំ"
          icon={FileText}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="ឧ. សូមដាក់ភេសជ្ជៈដាច់ដោយឡែក"
        />
      </form>
    </Dialog>
  )
}

export default OrderNoteDialog
