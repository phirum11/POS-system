import React, { useState } from 'react'
import { Check, Settings, User, Wallet } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Input from '../../../components/ui/Input'
import Button from '../../../components/ui/Button'
import { useI18n } from '../../../i18n'

const StaffPermissionsDialog = ({ open, onClose, initialValue, onSave }) => {
  const { t } = useI18n()
  const [cashierRole, setCashierRole] = useState(initialValue?.cashierRole || '')
  const [supervisorRole, setSupervisorRole] = useState(initialValue?.supervisorRole || '')
  const [managerRole, setManagerRole] = useState(initialValue?.managerRole || '')

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave?.({
      cashierRole: cashierRole.trim(),
      supervisorRole: supervisorRole.trim(),
      managerRole: managerRole.trim(),
    })
    onClose?.()
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={t('settings.staffPermissions.title')}
      subtitle={t('settings.staffPermissions.dialogSubtitle')}
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            {t('common.cancel')}
          </Button>
          <Button type="submit" form="staff-roles-form" variant="primary" className="flex-1">
            <Check className="h-4 w-4" strokeWidth={1.8} />
            <span>{t('common.save')}</span>
          </Button>
        </>
      }
    >
      <form id="staff-roles-form" onSubmit={handleSubmit} className="space-y-3">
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
      </form>
    </Dialog>
  )
}

export default StaffPermissionsDialog
