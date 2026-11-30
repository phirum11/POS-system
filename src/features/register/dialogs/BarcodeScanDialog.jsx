import React, { useMemo, useState } from 'react'
import Dialog from '../../../components/ui/Dialog'
import Input from '../../../components/ui/Input'
import Button from '../../../components/ui/Button'
import Badge from '../../../components/ui/Badge'
import { BarcodeScanIcon } from '../../../components/shared/Icons'

const BarcodeScanDialog = ({ open, onClose, products = [], onAddProduct }) => {
  const [barcode, setBarcode] = useState('')

  const matched = useMemo(() => {
    const q = barcode.trim().toLowerCase()
    if (!q) return null
    return products.find(
      (p) => p.barcode?.toLowerCase() === q || p.sku?.toLowerCase() === q,
    )
  }, [barcode, products])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!matched) return
    onAddProduct?.(matched)
    setBarcode('')
    onClose?.()
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="ស្កេនបាកូដ"
      subtitle="ស្កេន ឬបញ្ចូលលេខបាកូដដោយដៃ"
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            បោះបង់
          </Button>
          <Button
            type="submit"
            form="barcode-scan-form"
            variant="primary"
            disabled={!matched}
            className="flex-1"
          >
            <BarcodeScanIcon className="h-4 w-4" strokeWidth={1.8} />
            <span>បន្ថែមទំនិញ</span>
          </Button>
        </>
      }
    >
      <form id="barcode-scan-form" onSubmit={handleSubmit} className="space-y-3">
        <Input
          label="បាកូដ"
          icon={BarcodeScanIcon}
          value={barcode}
          onChange={(e) => setBarcode(e.target.value)}
          placeholder="បញ្ចូលលេខបាកូដ ឬ SKU"
          autoFocus
        />

        {matched ? (
          <Badge tone="mint">
            {matched.name} · {matched.sku || matched.barcode}
          </Badge>
        ) : barcode.trim() ? (
          <Badge tone="neutral">រកមិនឃើញទំនិញត្រូវនឹងបាកូដនេះ</Badge>
        ) : null}
      </form>
    </Dialog>
  )
}

export default BarcodeScanDialog
