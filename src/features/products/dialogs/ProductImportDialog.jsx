import React from 'react'
import { Check, Download } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Button from '../../../components/ui/Button'
import { useI18n } from '../../../i18n'

const ProductImportDialog = ({ open, onClose, onConfirm }) => {
  const { t } = useI18n()

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={t('products.importDialog.title')}
      subtitle={t('products.importDialog.subtitle')}
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            {t('common.cancel')}
          </Button>
          <Button variant="primary" onClick={onConfirm} className="flex-1">
            <Check className="h-4 w-4" strokeWidth={1.8} />
            <span>{t('products.importDialog.confirm')}</span>
          </Button>
        </>
      }
    >
      <div className="flex items-center gap-3 rounded-[14px] border border-dashed border-[var(--color-border)] bg-[var(--color-subtle)] p-6 text-sm text-[var(--color-muted)]">
        <Download className="h-5 w-5 text-[var(--color-brand)]" strokeWidth={1.8} />
        <span>{t('products.importDialog.hint')}</span>
      </div>
    </Dialog>
  )
}

export default ProductImportDialog
