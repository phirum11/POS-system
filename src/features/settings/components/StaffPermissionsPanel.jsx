import React, { useState } from 'react'
import { Crown, Settings, User, Users, Wallet } from 'lucide-react'
import Badge from '../../../components/ui/Badge'
import Input from '../../../components/ui/Input'
import { useI18n } from '../../../i18n'
import SettingsPanelFrame from './SettingsPanelFrame'

const StaffPermissionsPanel = ({ value, onSave }) => {
  const { t } = useI18n()
  const [cashierRole, setCashierRole] = useState(value?.cashierRole || '')
  const [supervisorRole, setSupervisorRole] = useState(value?.supervisorRole || '')
  const [managerRole, setManagerRole] = useState(value?.managerRole || '')

  const isDirty =
    cashierRole.trim() !== (value?.cashierRole || '').trim() ||
    supervisorRole.trim() !== (value?.supervisorRole || '').trim() ||
    managerRole.trim() !== (value?.managerRole || '').trim()

  const handleReset = () => {
    setCashierRole(value?.cashierRole || '')
    setSupervisorRole(value?.supervisorRole || '')
    setManagerRole(value?.managerRole || '')
  }

  const handleSave = () => {
    onSave?.({
      cashierRole: cashierRole.trim(),
      supervisorRole: supervisorRole.trim(),
      managerRole: managerRole.trim(),
    })
  }

  return (
    <SettingsPanelFrame
      icon={Users}
      title={t('settings.staffPermissions.title')}
      description={t('settings.staffPermissions.dialogSubtitle')}
      isDirty={isDirty}
      onSave={handleSave}
      onReset={handleReset}
    >
      <div className="space-y-4">
        <Input
          label={t('settings.staffPermissions.cashierLabel')}
          icon={User}
          value={cashierRole}
          onChange={(e) => setCashierRole(e.target.value)}
          placeholder={t('settings.staffPermissions.cashierPlaceholder')}
        />
        <Input
          label={t('settings.staffPermissions.supervisorLabel')}
          icon={Wallet}
          value={supervisorRole}
          onChange={(e) => setSupervisorRole(e.target.value)}
          placeholder={t('settings.staffPermissions.supervisorPlaceholder')}
        />
        <Input
          label={t('settings.staffPermissions.managerLabel')}
          icon={Settings}
          value={managerRole}
          onChange={(e) => setManagerRole(e.target.value)}
          placeholder={t('settings.staffPermissions.managerPlaceholder')}
        />

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[6px] border border-[var(--color-border)] bg-[var(--color-subtle)]/60 px-4 py-3">
          <div className="flex items-start gap-3 min-w-0">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] bg-[var(--color-white)] border border-[var(--color-border)] text-[var(--color-brand)]">
              <Crown className="h-4 w-4" strokeWidth={1.8} />
            </span>
            <div className="min-w-0">
              <div className="text-sm font-semibold text-[var(--color-ink)]">
                {t('settings.staffPermissions.ownerLabel')}
              </div>
              <p className="text-xs text-[var(--color-muted)]">
                {t('settings.staffPermissions.ownerDesc')}
              </p>
            </div>
          </div>
          <Badge tone="mint">{t('settings.staffPermissions.fullAccess')}</Badge>
        </div>
      </div>
    </SettingsPanelFrame>
  )
}

export default StaffPermissionsPanel
