import React, { useState } from 'react'
import { Printer, Wallet } from 'lucide-react'
import Badge from '../../../components/ui/Badge'
import Button from '../../../components/ui/Button'
import Input from '../../../components/ui/Input'
import { BarcodeScanIcon } from '../../../components/shared/Icons'
import { useI18n } from '../../../i18n'
import SettingsPanelFrame from './SettingsPanelFrame'

const HardwareReceiptPanel = ({ value, registerLabel = '', onSave, onNotify }) => {
  const { t } = useI18n()
  const [printer, setPrinter] = useState(value?.printer || '')
  const [scanner, setScanner] = useState(value?.scanner || '')
  const [cashDrawer, setCashDrawer] = useState(value?.cashDrawer || '')

  const isDirty =
    printer.trim() !== (value?.printer || '').trim() ||
    scanner.trim() !== (value?.scanner || '').trim() ||
    cashDrawer.trim() !== (value?.cashDrawer || '').trim()

  const handleReset = () => {
    setPrinter(value?.printer || '')
    setScanner(value?.scanner || '')
    setCashDrawer(value?.cashDrawer || '')
  }

  const handleSave = () => {
    onSave?.({
      printer: printer.trim(),
      scanner: scanner.trim(),
      cashDrawer: cashDrawer.trim(),
    })
  }

  const handleTestPrint = () => {
    if (!printer.trim()) {
      onNotify?.(t('settings.hardwareReceipt.noPrinterToast'), 'amber')
      return
    }
    onNotify?.(t('settings.hardwareReceipt.testPrintToast', { printer: printer.trim() }), 'success')
  }

  const devices = [
    {
      id: 'printer',
      label: t('settings.hardwareReceipt.printerLabel'),
      connected: Boolean(printer.trim()),
      icon: Printer,
    },
    {
      id: 'scanner',
      label: t('settings.hardwareReceipt.scannerLabel'),
      connected: Boolean(scanner.trim()),
      icon: BarcodeScanIcon,
    },
    {
      id: 'drawer',
      label: t('settings.hardwareReceipt.drawerLabel'),
      connected: Boolean(cashDrawer.trim()),
      icon: Wallet,
    },
  ]

  return (
    <SettingsPanelFrame
      icon={Printer}
      title={t('settings.hardwareReceipt.title')}
      description={
        registerLabel
          ? t('settings.hardwareReceipt.subtitleRegister', { register: registerLabel })
          : t('settings.hardwareReceipt.subtitleDefault')
      }
      isDirty={isDirty}
      onSave={handleSave}
      onReset={handleReset}
      headerRight={
        <Button variant="outline" size="sm" onClick={handleTestPrint}>
          <Printer className="h-3.5 w-3.5" strokeWidth={1.8} />
          <span>{t('settings.hardwareReceipt.testPrint')}</span>
        </Button>
      }
    >
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {devices.map((device) => {
          const DeviceIcon = device.icon
          return (
            <div
              key={device.id}
              className="flex items-center justify-between gap-2 rounded-[6px] border border-[var(--color-border)] bg-[var(--color-subtle)]/50 px-3 py-2.5"
            >
              <div className="flex items-center gap-2 min-w-0">
                <DeviceIcon className="h-4 w-4 shrink-0 text-[var(--color-muted)]" strokeWidth={1.8} />
                <span className="truncate text-xs font-medium text-[var(--color-ink)]">
                  {device.label}
                </span>
              </div>
              <Badge tone={device.connected ? 'mint' : 'neutral'} className="h-6 px-1.5 text-[11px]">
                {device.connected
                  ? t('settings.hardwareReceipt.connectedBadge')
                  : t('settings.hardwareReceipt.disconnectedBadge')}
              </Badge>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
          containerClassName="md:col-span-2"
          label={t('settings.hardwareReceipt.drawerLabel')}
          icon={Wallet}
          value={cashDrawer}
          onChange={(e) => setCashDrawer(e.target.value)}
          placeholder={t('settings.hardwareReceipt.drawerPlaceholder')}
        />
      </div>
    </SettingsPanelFrame>
  )
}

export default HardwareReceiptPanel
