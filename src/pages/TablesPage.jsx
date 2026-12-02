import React, { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/ui/Button'
import Tabs from '../components/ui/Tabs'
import { TableCounterIcon } from '../components/shared/Icons'
import { KitchenTicketBoard, TableFloorPlan } from '../features/tables-kitchen'
import { useApp, useCart } from '../store/contexts'
import { useI18n } from '../i18n'
import { PATHS } from '../router/paths'

const TablesPage = () => {
  const navigate = useNavigate()
  const { tables, kitchenTickets, updateTableStatus, advanceKitchenTicket, notify } = useApp()
  const { setTableId, setOrderType } = useCart()
  const { t } = useI18n()
  const [view, setView] = useState('tables')

  const viewTabs = useMemo(
    () => [
      { id: 'tables', label: t('tables.tabTables') },
      { id: 'kitchen', label: t('tables.tabKitchenShort') },
    ],
    [t],
  )

  const handleTableAction = (table) => {
    setTableId(table.id)
    setOrderType('dine_in')
    if (table.status === 'available') {
      updateTableStatus(table.id, 'occupied')
    }
    navigate(PATHS.REGISTER)
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[28px] sm:text-[32px] font-bold text-[var(--color-ink)]">
            {view === 'kitchen' ? t('tables.kitchenTitle') : t('tables.tablesTitle')}
          </h1>
          <p className="mt-1 text-sm text-[var(--color-muted)]">
            {view === 'kitchen' ? t('tables.kitchenSubtitle') : t('tables.tablesSubtitle')}
          </p>
        </div>

        <Button
          variant="primary"
          onClick={() => setView((prev) => (prev === 'tables' ? 'kitchen' : 'tables'))}
        >
          <TableCounterIcon className="h-4 w-4" strokeWidth={1.8} />
          <span>{view === 'kitchen' ? t('tables.tabTables') : t('tables.tabKitchen')}</span>
        </Button>
      </div>

      <Tabs items={viewTabs} activeKey={view} onChange={setView} />

      {view === 'kitchen' ? (
        <KitchenTicketBoard
          tickets={kitchenTickets}
          onAdvanceTicket={(id, status) => {
            advanceKitchenTicket(id, status)
            notify(t('tables.kitchenUpdatedToast'))
          }}
        />
      ) : (
        <TableFloorPlan tables={tables} onTableAction={handleTableAction} />
      )}
    </div>
  )
}

export default TablesPage
