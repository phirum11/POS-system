import React, { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/ui/Button'
import Tabs from '../components/ui/Tabs'
import { TableCounterIcon } from '../components/shared/Icons'
import { KitchenTicketBoard } from '../features/tables-kitchen'
import { useApp } from '../store/contexts'
import { useI18n } from '../i18n'
import { PATHS } from '../router/paths'

const KitchenPage = () => {
  const navigate = useNavigate()
  const { kitchenTickets, advanceKitchenTicket, notify } = useApp()
  const { t } = useI18n()

  const viewTabs = useMemo(
    () => [
      { id: 'tables', label: t('tables.tabTables') },
      { id: 'kitchen', label: t('tables.tabKitchenShort') },
    ],
    [t],
  )

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[28px] sm:text-[32px] font-bold text-[var(--color-ink)]">
            {t('tables.kitchenTitle')}
          </h1>
          <p className="mt-1 text-sm text-[var(--color-muted)]">{t('tables.kitchenSubtitle')}</p>
        </div>

        <Button variant="primary" onClick={() => navigate(PATHS.TABLES)}>
          <TableCounterIcon className="h-4 w-4" strokeWidth={1.8} />
          <span>{t('tables.tabTables')}</span>
        </Button>
      </div>

      <Tabs
        items={viewTabs}
        activeKey="kitchen"
        onChange={(next) => {
          if (next === 'tables') navigate(PATHS.TABLES)
        }}
      />

      <KitchenTicketBoard
        tickets={kitchenTickets}
        onAdvanceTicket={(id, status) => {
          advanceKitchenTicket(id, status)
          notify(t('tables.kitchenUpdatedToast'))
        }}
      />
    </div>
  )
}

export default KitchenPage
