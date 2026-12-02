import React, { useMemo, useState } from 'react'
import Dialog from '../../../components/ui/Dialog'
import Input from '../../../components/ui/Input'
import Button from '../../../components/ui/Button'
import Badge from '../../../components/ui/Badge'
import { BarcodeScanIcon } from '../../../components/shared/Icons'
import { useI18n } from '../../../i18n'

const BarcodeScanDialog = ({ open, onClose, products = [], onAddProduct }) => {
  const { t } = useI18n()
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
      title={t('register.barcodeDialog.title')}
      subtitle={t('register.barcodeDialog.subtitle')}
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            {t('common.cancel')}
          </Button>
          <Button
            type="submit"
            form="barcode-scan-form"
            variant="primary"
            disabled={!matched}
            className="flex-1"
          >
            <BarcodeScanIcon className="h-4 w-4" strokeWidth={1.8} />
            <span>{t('register.barcodeDialog.addItem')}</span>
          </Button>
        </>
      }
    >
      <form id="barcode-scan-form" onSubmit={handleSubmit} className="space-y-3">
        <Input
          label={t('register.barcodeDialog.fieldLabel')}
          icon={BarcodeScanIcon}
          value={barcode}
          onChange={(e) => setBarcode(e.target.value)}
          placeholder={t('register.barcodeDialog.placeholder')}
          autoFocus
        />

        {matched ? (
          <Badge tone="mint">
            {matched.name} · {matched.sku || matched.barcode}
          </Badge>
        ) : barcode.trim() ? (
          <Badge tone="neutral">{t('register.barcodeDialog.notFound')}</Badge>
        ) : null}
      </form>
    </Dialog>
  )
}

export default BarcodeScanDialog
