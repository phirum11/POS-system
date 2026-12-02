import React, { useState } from 'react'
import { Check, Printer, Wallet } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Input from '../../../components/ui/Input'
import Button from '../../../components/ui/Button'
import { BarcodeScanIcon } from '../../../components/shared/Icons'
import { useI18n } from '../../../i18n'

const HardwareReceiptDialog = ({ open, onClose, initialValue, registerLabel = '', onSave }) => {
  const { t } = useI18n()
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
      title={t('settings.hardwareReceipt.title')}
      subtitle={
        registerLabel
          ? t('settings.hardwareReceipt.subtitleRegister', { register: registerLabel })
          : t('settings.hardwareReceipt.subtitleDefault')
      }
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            {t('common.cancel')}
          </Button>
          <Button type="submit" form="hardware-form" variant="primary" className="flex-1">
            <Check className="h-4 w-4" strokeWidth={1.8} />
            <span>{t('common.save')}</span>
          </Button>
        </>
      }
    >
      <form id="hardware-form" onSubmit={handleSubmit} className="space-y-3">
        <Input
          label={t('settings.hardwareReceipt.printerLabel')}
          icon={Printer}
          value={printer}
          onChange={(e) => setPrinter(e.target.value)}
          placeholder={t('settings.hardwareReceipt.printerPlaceholder')}
        />
        <Input
          label={t('settings.hardwareReceipt.scannerLabel')}
          icon={BarcodeScanIcon}
          value={scanner}
          onChange={(e) => setScanner(e.target.value)}
          placeholder={t('settings.hardwareReceipt.scannerPlaceholder')}
        />
        <Input
          label={t('settings.hardwareReceipt.drawerLabel')}
          icon={Wallet}
          value={cashDrawer}
          onChange={(e) => setCashDrawer(e.target.value)}
          placeholder={t('settings.hardwareReceipt.drawerPlaceholder')}
        />
      </form>
    </Dialog>
  )
}

export default HardwareReceiptDialog
