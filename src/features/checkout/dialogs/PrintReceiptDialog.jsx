import React from 'react'
import { Check, Printer } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Button from '../../../components/ui/Button'
import { useI18n } from '../../../i18n'

const PrintReceiptDialog = ({ open, onClose, receiptNumber, onPrint }) => {
  const { t } = useI18n()

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={t('receipt.printDialogTitle')}
      subtitle={receiptNumber ? t('common.receiptWithNumber', { number: receiptNumber }) : undefined}
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            {t('common.cancel')}
          </Button>
          <Button variant="primary" onClick={onPrint} className="flex-1">
            <Check className="h-4 w-4" strokeWidth={1.8} />
            <span>{t('receipt.printDialogAction')}</span>
          </Button>
        </>
      }
    >
      <div className="flex items-center gap-3 rounded-[14px] border border-[var(--color-border)] bg-[var(--color-subtle)] p-4 text-sm text-[var(--color-ink)]">
        <Printer className="h-4 w-4 text-[var(--color-brand)]" strokeWidth={1.8} />
        <span>{t('receipt.printDialogDesc')}</span>
      </div>
    </Dialog>
  )
}

export default PrintReceiptDialog
