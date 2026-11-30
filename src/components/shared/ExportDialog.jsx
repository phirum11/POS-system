import React from 'react'
import { Check, Download } from 'lucide-react'
import Dialog from '../ui/Dialog'
import Button from '../ui/Button'

const ExportDialog = ({ open, onClose, onConfirm, title = 'នាំចេញទិន្នន័យ', subtitle, countLabel }) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={title}
      subtitle={subtitle}
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            បោះបង់
          </Button>
          <Button variant="primary" onClick={onConfirm} className="flex-1">
            <Check className="h-4 w-4" strokeWidth={1.8} />
            <span>នាំចេញ CSV</span>
          </Button>
        </>
      }
    >
      <div className="flex items-center gap-3 rounded-[14px] border border-[var(--color-border)] bg-[var(--color-subtle)] px-4 py-3 text-sm text-[var(--color-text)]">
        <Download className="h-4 w-4 text-[var(--color-brand)]" strokeWidth={1.8} />
        <span>{countLabel || 'រៀបចំឯកសារ CSV សម្រាប់ទាញយក'}</span>
      </div>
    </Dialog>
  )
}

export default ExportDialog
