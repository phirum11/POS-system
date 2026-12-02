import React from 'react'
import { ChevronRight, Globe, Printer, RefreshCw, Store, Tag, Users } from 'lucide-react'
import Card from '../../../components/ui/Card'
import Badge from '../../../components/ui/Badge'
import Button from '../../../components/ui/Button'
import { useI18n } from '../../../i18n'

const SettingsMenu = ({ settings, isOnline, onOpenSection }) => {
  const { t } = useI18n()

  const items = [
    {
      id: 'storeInfo',
      title: t('settings.storeInfo.title'),
      description: t('settings.storeInfo.description'),
      badge: settings?.storeInfo?.name || t('settings.notConfigured'),
      icon: Store,
    },
    {
      id: 'languageCurrency',
      title: t('settings.languageCurrency.title'),
      description: t('settings.languageCurrency.description'),
      badge: settings?.languageCurrency?.language === 'en' ? 'English' : 'ខ្មែរ',
      icon: Globe,
    },
    {
      id: 'taxPricing',
      title: t('settings.taxPricing.title'),
      description: t('settings.taxPricing.description'),
      badge: settings?.taxPricing?.taxMode || t('settings.taxPricing.defaultBadge'),
      icon: Tag,
    },
    {
      id: 'hardwareReceipt',
      title: t('settings.hardwareReceipt.title'),
      description: t('settings.hardwareReceipt.description'),
      badge: settings?.hardwareReceipt?.printer
        ? t('settings.hardwareReceipt.connectedBadge')
        : t('settings.hardwareReceipt.disconnectedBadge'),
      icon: Printer,
    },
    {
      id: 'staffPermissions',
      title: t('settings.staffPermissions.title'),
      description: t('settings.staffPermissions.description'),
      badge: t('settings.staffPermissions.badge'),
      icon: Users,
    },
    {
      id: 'sync',
      title: t('settings.sync.title'),
      description: t('settings.sync.description'),
      badge: isOnline ? t('settings.sync.syncedBadge') : t('settings.sync.offlineBadge'),
      icon: RefreshCw,
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {items.map((item) => {
        const Icon = item.icon
        return (
          <Card key={item.id} className="p-5 flex flex-col justify-between gap-5">
            <div className="flex items-start gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[var(--color-mint)] text-[var(--color-brand)]">
                <Icon className="h-5 w-5" strokeWidth={1.8} />
              </span>
              <div className="min-w-0">
                <h3 className="text-lg font-bold text-[var(--color-ink)]">{item.title}</h3>
                <p className="mt-0.5 text-xs text-[var(--color-muted)]">{item.description}</p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2">
              <Badge tone="mint">{item.badge}</Badge>
              <Button variant="outline" size="sm" onClick={() => onOpenSection?.(item.id)}>
                <ChevronRight className="h-4 w-4" />
                <span>{t('settings.openSection')}</span>
              </Button>
            </div>
          </Card>
        )
      })}
    </div>
  )
}

export default SettingsMenu
