import React, { useState } from 'react'
import {
  HardwareReceiptPanel,
  LanguageCurrencyPanel,
  SettingsNav,
  StaffPermissionsPanel,
  StoreInfoPanel,
  SyncStatusPanel,
  TaxPricingPanel,
} from '../features/settings'
import { useApp } from '../store/contexts'
import { useI18n } from '../i18n'

const SettingsPage = () => {
  const { settings, registerLabel, isOnline, updateSettingsSection, notify } = useApp()
  const { t } = useI18n()
  const [activeSection, setActiveSection] = useState('storeInfo')

  const handleSectionSave = (section, payload) => {
    updateSettingsSection(section, payload)
    notify(t('settings.savedToast'), 'success')
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-[28px] sm:text-[32px] font-bold text-[var(--color-ink)]">
          {t('settings.title')}
        </h1>
        <p className="mt-1 text-sm text-[var(--color-muted)]">{t('settings.subtitle')}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[248px_minmax(0,1fr)] gap-5 items-start">
        <SettingsNav
          activeSection={activeSection}
          onSelect={setActiveSection}
          settings={settings}
          isOnline={isOnline}
        />

        <div className="min-w-0">
          {activeSection === 'storeInfo' ? (
            <StoreInfoPanel
              key={JSON.stringify(settings.storeInfo)}
              value={settings.storeInfo}
              onSave={(data) => handleSectionSave('storeInfo', data)}
            />
          ) : null}

          {activeSection === 'languageCurrency' ? (
            <LanguageCurrencyPanel
              key={JSON.stringify(settings.languageCurrency)}
              value={settings.languageCurrency}
              onSave={(data) => handleSectionSave('languageCurrency', data)}
            />
          ) : null}

          {activeSection === 'taxPricing' ? (
            <TaxPricingPanel
              key={JSON.stringify(settings.taxPricing)}
              value={settings.taxPricing}
              onSave={(data) => handleSectionSave('taxPricing', data)}
            />
          ) : null}

          {activeSection === 'hardwareReceipt' ? (
            <HardwareReceiptPanel
              key={JSON.stringify(settings.hardwareReceipt)}
              value={settings.hardwareReceipt}
              registerLabel={registerLabel || ''}
              onSave={(data) => handleSectionSave('hardwareReceipt', data)}
              onNotify={notify}
            />
          ) : null}

          {activeSection === 'staffPermissions' ? (
            <StaffPermissionsPanel
              key={JSON.stringify(settings.staffPermissions)}
              value={settings.staffPermissions}
              onSave={(data) => handleSectionSave('staffPermissions', data)}
            />
          ) : null}

          {activeSection === 'sync' ? (
            <SyncStatusPanel
              sync={settings.sync}
              onUpdateSync={(patch) => updateSettingsSection('sync', patch)}
              onNotify={notify}
            />
          ) : null}
        </div>
      </div>
    </div>
  )
}

export default SettingsPage
