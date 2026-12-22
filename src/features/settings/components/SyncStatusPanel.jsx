import React from 'react'
import { CheckCircle2, Clock, RefreshCw, Wifi, WifiOff } from 'lucide-react'
import Badge from '../../../components/ui/Badge'
import Button from '../../../components/ui/Button'
import { useI18n } from '../../../i18n'
import { combineClassNames } from '../../../utils/combineClassNames'
import SettingsPanelFrame from './SettingsPanelFrame'

const SyncStatusPanel = ({ sync, onUpdateSync, onNotify }) => {
  const { t, locale } = useI18n()
  const isConnected = sync?.status === 'connected'
  const pendingCount = sync?.pendingCount ?? 0

  const lastSyncedLabel = sync?.lastSyncedAt
    ? new Date(sync.lastSyncedAt).toLocaleTimeString(locale === 'en' ? 'en-US' : 'km-KH', {
        hour: '2-digit',
        minute: '2-digit',
      })
    : t('settings.sync.notSyncedYet')

  const handleSyncNow = () => {
    onUpdateSync?.({
      status: 'connected',
      pendingCount: 0,
      lastSyncedAt: new Date().toISOString(),
    })
    onNotify?.(t('settings.sync.syncSuccessToast'), 'success')
  }

  const handleToggleConnection = () => {
    const nextStatus = isConnected ? 'offline' : 'connected'
    onUpdateSync?.({
      status: nextStatus,
      lastSyncedAt: nextStatus === 'connected' ? new Date().toISOString() : sync?.lastSyncedAt,
    })
  }

  return (
    <SettingsPanelFrame
      icon={RefreshCw}
      title={t('settings.sync.title')}
      description={t('settings.sync.dialogSubtitle')}
      hideFooter
      headerRight={
        <Badge tone={isConnected ? 'mint' : 'amber'}>
          {isConnected ? t('settings.sync.syncedBadge') : t('settings.sync.offlineBadge')}
        </Badge>
      }
    >
      <div
        className={combineClassNames(
          'flex flex-wrap items-center justify-between gap-4 rounded-[6px] border p-4',
          isConnected
            ? 'border-[var(--color-success-border)] bg-[var(--color-success-bg)]'
            : 'border-[var(--color-amber-border)] bg-[var(--color-amber-bg)]',
        )}
      >
        <div className="flex items-center gap-3">
          <span
            className={combineClassNames(
              'flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] bg-[var(--color-white)] border',
              isConnected
                ? 'border-[var(--color-success-border)] text-[var(--color-success)]'
                : 'border-[var(--color-amber-border)] text-[var(--color-amber)]',
            )}
          >
            {isConnected ? (
              <Wifi className="h-5 w-5" strokeWidth={1.8} />
            ) : (
              <WifiOff className="h-5 w-5" strokeWidth={1.8} />
            )}
          </span>
          <div>
            <div className="text-sm font-semibold text-[var(--color-ink)]">
              {t('settings.sync.statusLabel')}
            </div>
            <div className="text-xs text-[var(--color-muted)]">
              {isConnected ? t('settings.sync.statusConnected') : t('settings.sync.statusOffline')}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleToggleConnection}>
            {isConnected ? (
              <>
                <WifiOff className="h-3.5 w-3.5" strokeWidth={1.8} />
                <span>{t('settings.sync.switchOffline')}</span>
              </>
            ) : (
              <>
                <Wifi className="h-3.5 w-3.5" strokeWidth={1.8} />
                <span>{t('settings.sync.switchOnline')}</span>
              </>
            )}
          </Button>
          <Button variant="primary" size="sm" onClick={handleSyncNow}>
            <RefreshCw className="h-3.5 w-3.5" strokeWidth={1.8} />
            <span>{t('settings.sync.syncNow')}</span>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="rounded-[6px] border border-[var(--color-border)] bg-[var(--color-subtle)]/40 p-4">
          <div className="flex items-center gap-2 text-xs font-medium text-[var(--color-muted)]">
            <Clock className="h-4 w-4" strokeWidth={1.8} />
            <span>{t('settings.sync.pendingLabel')}</span>
          </div>
          <div className="mt-2 text-lg font-bold text-[var(--color-ink)]">
            {t('settings.sync.pendingValue', { count: pendingCount })}
          </div>
        </div>

        <div className="rounded-[6px] border border-[var(--color-border)] bg-[var(--color-subtle)]/40 p-4">
          <div className="flex items-center gap-2 text-xs font-medium text-[var(--color-muted)]">
            <CheckCircle2 className="h-4 w-4" strokeWidth={1.8} />
            <span>{t('settings.sync.lastSyncedLabel')}</span>
          </div>
          <div className="mt-2 text-lg font-bold text-[var(--color-ink)]">{lastSyncedLabel}</div>
        </div>
      </div>

      <p className="text-xs text-[var(--color-muted)]">{t('settings.sync.offlineHint')}</p>
    </SettingsPanelFrame>
  )
}

export default SyncStatusPanel
