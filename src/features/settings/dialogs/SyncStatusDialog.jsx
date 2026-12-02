import React from 'react'
import { Check, Clock, RefreshCw } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Input from '../../../components/ui/Input'
import Button from '../../../components/ui/Button'
import { useI18n } from '../../../i18n'

const SyncStatusDialog = ({ open, onClose, sync }) => {
  const { t } = useI18n()
  const isConnected = sync?.status === 'connected'

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={t('settings.sync.title')}
      subtitle={t('settings.sync.dialogSubtitle')}
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            {t('common.cancel')}
          </Button>
          <Button variant="primary" onClick={onClose} className="flex-1">
            <Check className="h-4 w-4" strokeWidth={1.8} />
            <span>{t('common.close')}</span>
          </Button>
        </>
      }
    >
      <Input
        label={t('settings.sync.statusLabel')}
        icon={RefreshCw}
        readOnly
        value={isConnected ? t('settings.sync.statusConnected') : t('settings.sync.statusOffline')}
      />
      <Input
        label={t('settings.sync.pendingLabel')}
        icon={Clock}
        readOnly
        value={t('settings.sync.pendingValue', { count: sync?.pendingCount ?? 0 })}
      />
    </Dialog>
  )
}

export default SyncStatusDialog
