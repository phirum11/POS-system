import React from 'react'
import { Globe, Printer, RefreshCw, Store, Tag, Users } from 'lucide-react'
import { useI18n } from '../../../i18n'
import { combineClassNames } from '../../../utils/combineClassNames'

const SettingsNav = ({ activeSection, onSelect, settings, isOnline }) => {
  const { t } = useI18n()

  const groups = [
    {
      id: 'general',
      label: t('settings.groups.general'),
      items: [
        {
          id: 'storeInfo',
          title: t('settings.storeInfo.title'),
          icon: Store,
        },
        {
          id: 'languageCurrency',
          title: t('settings.languageCurrency.title'),
          icon: Globe,
        },
      ],
    },
    {
      id: 'operations',
      label: t('settings.groups.operations'),
      items: [
        {
          id: 'taxPricing',
          title: t('settings.taxPricing.title'),
          icon: Tag,
        },
        {
          id: 'hardwareReceipt',
          title: t('settings.hardwareReceipt.title'),
          dotTone: settings?.hardwareReceipt?.printer ? 'success' : 'muted',
          icon: Printer,
        },
      ],
    },
    {
      id: 'system',
      label: t('settings.groups.system'),
      items: [
        {
          id: 'staffPermissions',
          title: t('settings.staffPermissions.title'),
          icon: Users,
        },
        {
          id: 'sync',
          title: t('settings.sync.title'),
          dotTone: isOnline ? 'success' : 'amber',
          icon: RefreshCw,
        },
      ],
    },
  ]

  const allItems = groups.flatMap((g) => g.items)

  return (
    <>
      {/* Mobile / tablet horizontal strip */}
      <div className="flex lg:hidden gap-1.5 overflow-x-auto pb-1 -mx-1 px-1">
        {allItems.map((item) => {
          const Icon = item.icon
          const isActive = activeSection === item.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item.id)}
              className={combineClassNames(
                'flex shrink-0 items-center gap-2 rounded-[6px] border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap',
                isActive
                  ? 'border-[var(--color-brand)] bg-[var(--color-brand)] text-white'
                  : 'border-[var(--color-border)] bg-[var(--color-white)] text-[var(--color-muted)] hover:text-[var(--color-ink)] hover:bg-[var(--color-subtle)]',
              )}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={1.8} />
              <span>{item.title}</span>
            </button>
          )
        })}
      </div>

      {/* Desktop clean minimal vertical nav */}
      <nav
        aria-label={t('settings.title')}
        className="hidden lg:flex flex-col rounded-[6px] border border-[var(--color-border)] bg-[var(--color-white)] p-2"
      >
        {groups.map((group, groupIndex) => (
          <div
            key={group.id}
            className={combineClassNames(
              'space-y-0.5',
              groupIndex > 0 && 'mt-2.5 border-t border-[var(--color-border)] pt-2.5',
            )}
          >
            <p className="px-2.5 py-1 text-[11px] font-medium text-[var(--color-quiet)]">
              {group.label}
            </p>
            {group.items.map((item) => {
              const Icon = item.icon
              const isActive = activeSection === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelect(item.id)}
                  className={combineClassNames(
                    'flex w-full items-center gap-2.5 rounded-[5px] px-2.5 py-2 text-left text-[13.5px] font-normal transition-colors cursor-pointer',
                    isActive
                      ? 'bg-[var(--color-subtle)] text-[var(--color-ink)]'
                      : 'text-[var(--color-muted)] hover:bg-[var(--color-subtle)]/60 hover:text-[var(--color-ink)]',
                  )}
                >
                  <Icon
                    className={combineClassNames(
                      'h-4 w-4 shrink-0',
                      isActive ? 'text-[var(--color-ink)]' : 'text-[var(--color-quiet)]',
                    )}
                    strokeWidth={isActive ? 2 : 1.75}
                  />
                  <span className="truncate flex-1">{item.title}</span>
                  {item.dotTone ? (
                    <span
                      className={combineClassNames(
                        'h-1.5 w-1.5 shrink-0 rounded-full',
                        item.dotTone === 'success' && 'bg-[var(--color-success)]',
                        item.dotTone === 'amber' && 'bg-[var(--color-amber)]',
                        item.dotTone === 'muted' && 'bg-[var(--color-border)]',
                      )}
                    />
                  ) : null}
                </button>
              )
            })}
          </div>
        ))}
      </nav>
    </>
  )
}

export default SettingsNav
