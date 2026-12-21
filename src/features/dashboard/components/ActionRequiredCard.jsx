import React from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronRight, Clock, TriangleAlert, Wallet } from 'lucide-react'
import Card from '../../../components/ui/Card'
import { useI18n } from '../../../i18n'
import { PATHS } from '../../../router/paths'

const ActionRequiredCard = ({ lowStockCount = 0, heldOrdersCount = 0, activeShift = null }) => {
  const navigate = useNavigate()
  const { t } = useI18n()

  const rows = [
    {
      id: 'low-stock',
      icon: TriangleAlert,
      iconBg: 'bg-[var(--color-amber-bg)] text-[var(--color-amber)]',
      title: t('dashboard.lowStockTitle'),
      subtitle: t('dashboard.lowStockSub', { count: lowStockCount }),
      to: PATHS.INVENTORY,
    },
    {
      id: 'held-orders',
      icon: Clock,
      iconBg: 'bg-[var(--color-blue-bg)] text-[var(--color-blue)]',
      title: t('dashboard.heldOrdersTitle'),
      subtitle: t('dashboard.heldOrdersSub', { count: heldOrdersCount }),
      to: PATHS.TRANSACTIONS,
    },
    {
      id: 'shift-status',
      icon: Wallet,
      iconBg: activeShift
        ? 'bg-[var(--color-success-bg)] text-[var(--color-success)]'
        : 'bg-[var(--color-subtle)] text-[var(--color-muted)]',
      title: activeShift ? t('dashboard.shiftOpenTitle') : t('dashboard.shiftClosedTitle'),
      subtitle: activeShift
        ? [activeShift.cashierName, activeShift.registerName].filter(Boolean).join(' · ') ||
          t('common.shiftOpen')
        : t('dashboard.shiftClosedSub'),
      to: PATHS.SHIFTS,
    },
  ]

  return (
    <Card className="p-5 h-[322px]">
      <h3 className="text-lg font-semibold text-[var(--color-ink)]">{t('dashboard.actionRequired')}</h3>
      <div className="mt-4 space-y-3">
        {rows.map((row) => {
          const Icon = row.icon
          return (
            <button
              key={row.id}
              type="button"
              onClick={() => navigate(row.to)}
              className="w-full flex items-center gap-3.5 rounded-[6px] border border-[var(--color-border)] bg-[var(--color-subtle)]/70 px-4 py-3 text-left hover:bg-[var(--color-subtle)] transition-colors cursor-pointer"
            >
              <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] ${row.iconBg}`}>
                <Icon className="h-4 w-4" strokeWidth={1.8} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-[var(--color-ink)] truncate">{row.title}</p>
                <p className="text-xs text-[var(--color-muted)] truncate">{row.subtitle}</p>
              </div>
              <ChevronRight className="h-4 w-4 text-[var(--color-muted)] shrink-0" />
            </button>
          )
        })}
      </div>
    </Card>
  )
}

export default ActionRequiredCard
