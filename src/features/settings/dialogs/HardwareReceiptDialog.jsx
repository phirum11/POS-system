import React, { useState } from 'react'
import { Check, Printer, Wallet } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Input from '../../../components/ui/Input'
import Button from '../../../components/ui/Button'
import { BarcodeScanIcon } from '../../../components/shared/Icons'

const HardwareReceiptDialog = ({ open, onClose, initialValue, registerLabel = '', onSave }) => {
  const [printer, setPrinter] = useState(initialValue?.printer || '')
  const [scanner, setScanner] = useState(initialValue?.scanner || '')
  const [cashDrawer, setCashDrawer] = useState(initialValue?.cashDrawer || '')

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave?.({ printer: printer.trim(), scanner: scanner.trim(), cashDrawer: cashDrawer.trim() })
    onClose?.()
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="ឧបករណ៍ និងបង្កាន់ដៃ"
      subtitle={registerLabel ? `ឧបករណ៍សម្រាប់${registerLabel}` : 'ឧបករណ៍សម្រាប់ចំណុចលក់'}
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            បោះបង់
          </Button>
          <Button type="submit" form="hardware-form" variant="primary" className="flex-1">
            <Check className="h-4 w-4" strokeWidth={1.8} />
            <span>រក្សាទុក</span>
          </Button>
        </>
      }
    >
      <form id="hardware-form" onSubmit={handleSubmit} className="space-y-3">
        <Input
          label="ម៉ាស៊ីនបោះពុម្ព"
          icon={Printer}
          value={printer}
          onChange={(e) => setPrinter(e.target.value)}
          placeholder="ម៉ាស៊ីនបោះពុម្ព ៨០ មម"
        />
        <Input
          label="ម៉ាស៊ីនស្កេន"
          icon={BarcodeScanIcon}
          value={scanner}
          onChange={(e) => setScanner(e.target.value)}
          placeholder="ស្កេនបាកូដ"
        />
        <Input
          label="ថតលុយ"
          icon={Wallet}
          value={cashDrawer}
          onChange={(e) => setCashDrawer(e.target.value)}
          placeholder="ថតលុយ ០១"
        />
      </form>
    </Dialog>
  )
}

export default HardwareReceiptDialog
