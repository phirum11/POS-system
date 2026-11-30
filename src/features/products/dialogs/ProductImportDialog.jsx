import React from 'react'
import { Check, Download } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Button from '../../../components/ui/Button'

const ProductImportDialog = ({ open, onClose, onConfirm }) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="នាំចូលផលិតផល"
      subtitle="នាំចូលបញ្ជីផលិតផលពីឯកសារ CSV"
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            បោះបង់
          </Button>
          <Button variant="primary" onClick={onConfirm} className="flex-1">
            <Check className="h-4 w-4" strokeWidth={1.8} />
            <span>នាំចូល CSV</span>
          </Button>
        </>
      }
    >
      <div className="flex items-center gap-3 rounded-[14px] border border-dashed border-[var(--color-border)] bg-[var(--color-subtle)] p-6 text-sm text-[var(--color-muted)]">
        <Download className="h-5 w-5 text-[var(--color-brand)]" strokeWidth={1.8} />
        <span>ជ្រើសឯកសារ CSV ដែលមានឈ្មោះផលិតផល SKU តម្លៃ និងប្រភេទ</span>
      </div>
    </Dialog>
  )
}

export default ProductImportDialog
