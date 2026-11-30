import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/ui/Button'
import Tabs from '../components/ui/Tabs'
import { TableCounterIcon } from '../components/shared/Icons'
import { KitchenTicketBoard, TableFloorPlan } from '../features/tables-kitchen'
import { useApp } from '../store/contexts'
import { useCart } from '../store/contexts'
import { PATHS } from '../router/paths'

const VIEW_TABS = [
  { id: 'tables', label: 'ផែនទីតុ' },
  { id: 'kitchen', label: 'ផ្ទះបាយ' },
]

const TablesPage = () => {
  const navigate = useNavigate()
  const { tables, kitchenTickets, updateTableStatus, advanceKitchenTicket, notify } = useApp()
  const { setTableId, setOrderType } = useCart()
  const [view, setView] = useState('tables')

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
            {view === 'kitchen' ? 'ផ្ទាំងផ្ទះបាយ' : 'តុ និងផ្ទះបាយ'}
          </h1>
          <p className="mt-1 text-sm text-[var(--color-muted)]">
            {view === 'kitchen'
              ? 'តម្រៀបការបញ្ជាទិញ និងធ្វើបច្ចុប្បន្នភាពពេលរៀបចំរួច'
              : 'មើលតុទំនេរ និងបញ្ជូនការបញ្ជាទិញទៅផ្ទះបាយ'}
          </p>
        </div>

        <Button
          variant="primary"
          onClick={() => setView((prev) => (prev === 'tables' ? 'kitchen' : 'tables'))}
        >
          <TableCounterIcon className="h-4 w-4" strokeWidth={1.8} />
          <span>{view === 'kitchen' ? 'ផែនទីតុ' : 'ផ្ទាំងផ្ទះបាយ'}</span>
        </Button>
      </div>

      <Tabs items={VIEW_TABS} activeKey={view} onChange={setView} />

      {view === 'kitchen' ? (
        <KitchenTicketBoard
          tickets={kitchenTickets}
          onAdvanceTicket={(id, status) => {
            advanceKitchenTicket(id, status)
            notify('បានធ្វើបច្ចុប្បន្នភាពស្ថានភាពផ្ទះបាយ')
          }}
        />
      ) : (
        <TableFloorPlan tables={tables} onTableAction={handleTableAction} />
      )}
    </div>
  )
}

export default TablesPage
