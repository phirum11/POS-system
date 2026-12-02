import React from 'react'
import { Check, Download } from 'lucide-react'
import Dialog from '../ui/Dialog'
import Button from '../ui/Button'
import { useI18n } from '../../i18n'

const ExportDialog = ({ open, onClose, onConfirm, title, subtitle, countLabel }) => {
  const { t } = useI18n()

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={title ?? t('common.exportDataTitle')}
      subtitle={subtitle}
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            {t('common.cancel')}
          </Button>
          <Button variant="primary" onClick={onConfirm} className="flex-1">
            <Check className="h-4 w-4" strokeWidth={1.8} />
            <span>{t('common.exportCsvAction')}</span>
          </Button>
        </>
      }
    >
      <div className="flex items-center gap-3 rounded-[14px] border border-[var(--color-border)] bg-[var(--color-subtle)] px-4 py-3 text-sm text-[var(--color-text)]">
        <Download className="h-4 w-4 text-[var(--color-brand)]" strokeWidth={1.8} />
        <span>{countLabel || t('common.exportCsvDefault')}</span>
      </div>
    </Dialog>
  )
}

export default ExportDialog
