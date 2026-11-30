import React, { useState } from 'react'
import { Check } from 'lucide-react'
import Button from '../components/ui/Button'
import {
  HardwareReceiptDialog,
  LanguageCurrencyDialog,
  SettingsMenu,
  SettingsSavedDialog,
  StaffPermissionsDialog,
  StoreInfoDialog,
  SyncStatusDialog,
  TaxPricingDialog,
} from '../features/settings'
import { useApp } from '../store/contexts'

const SettingsPage = () => {
  const { settings, registerLabel, isOnline, updateSettingsSection } = useApp()
  const [activeSection, setActiveSection] = useState(null)
  const [savedOpen, setSavedOpen] = useState(false)

  const handleSectionSave = (section, payload) => {
    updateSettingsSection(section, payload)
    setSavedOpen(true)
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[28px] sm:text-[32px] font-bold text-[var(--color-ink)]">ការកំណត់</h1>
          <p className="mt-1 text-sm text-[var(--color-muted)]">
            កំណត់ហាង សាខា ឧបករណ៍ និងសិទ្ធិអ្នកប្រើ
          </p>
        </div>

        <Button variant="primary" onClick={() => setSavedOpen(true)}>
          <Check className="h-4 w-4" strokeWidth={2} />
          <span>រក្សាទុក</span>
        </Button>
      </div>

      <SettingsMenu settings={settings} isOnline={isOnline} onOpenSection={setActiveSection} />

      <StoreInfoDialog
        key={activeSection === 'storeInfo' ? 'storeInfo-open' : 'storeInfo-closed'}
        open={activeSection === 'storeInfo'}
        onClose={() => setActiveSection(null)}
        initialValue={settings.storeInfo}
        onSave={(data) => handleSectionSave('storeInfo', data)}
      />
      <LanguageCurrencyDialog
        key={activeSection === 'languageCurrency' ? 'lang-open' : 'lang-closed'}
        open={activeSection === 'languageCurrency'}
        onClose={() => setActiveSection(null)}
        initialValue={settings.languageCurrency}
        onSave={(data) => handleSectionSave('languageCurrency', data)}
      />
      <TaxPricingDialog
        key={activeSection === 'taxPricing' ? 'tax-open' : 'tax-closed'}
        open={activeSection === 'taxPricing'}
        onClose={() => setActiveSection(null)}
        initialValue={settings.taxPricing}
        onSave={(data) => handleSectionSave('taxPricing', data)}
      />
      <HardwareReceiptDialog
        key={activeSection === 'hardwareReceipt' ? 'hw-open' : 'hw-closed'}
        open={activeSection === 'hardwareReceipt'}
        onClose={() => setActiveSection(null)}
        initialValue={settings.hardwareReceipt}
        registerLabel={registerLabel || ''}
        onSave={(data) => handleSectionSave('hardwareReceipt', data)}
      />
      <StaffPermissionsDialog
        key={activeSection === 'staffPermissions' ? 'staff-open' : 'staff-closed'}
        open={activeSection === 'staffPermissions'}
        onClose={() => setActiveSection(null)}
        initialValue={settings.staffPermissions}
        onSave={(data) => handleSectionSave('staffPermissions', data)}
      />
      <SyncStatusDialog
        open={activeSection === 'sync'}
        onClose={() => setActiveSection(null)}
        sync={settings.sync}
      />
      <SettingsSavedDialog open={savedOpen} onClose={() => setSavedOpen(false)} />
    </div>
  )
}

export default SettingsPage
