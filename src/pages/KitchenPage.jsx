import React from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/ui/Button'
import Tabs from '../components/ui/Tabs'
import { TableCounterIcon } from '../components/shared/Icons'
import { KitchenTicketBoard } from '../features/tables-kitchen'
import { useApp } from '../store/contexts'
import { PATHS } from '../router/paths'

const VIEW_TABS = [
  { id: 'tables', label: 'ផែនទីតុ' },
  { id: 'kitchen', label: 'ផ្ទះបាយ' },
]

const KitchenPage = () => {
  const navigate = useNavigate()
  const { kitchenTickets, advanceKitchenTicket, notify } = useApp()

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[28px] sm:text-[32px] font-bold text-[var(--color-ink)]">ផ្ទាំងផ្ទះបាយ</h1>
          <p className="mt-1 text-sm text-[var(--color-muted)]">
            តម្រៀបការបញ្ជាទិញ និងធ្វើបច្ចុប្បន្នភាពពេលរៀបចំរួច
          </p>
        </div>

        <Button variant="primary" onClick={() => navigate(PATHS.TABLES)}>
          <TableCounterIcon className="h-4 w-4" strokeWidth={1.8} />
          <span>ផែនទីតុ</span>
        </Button>
      </div>

      <Tabs
        items={VIEW_TABS}
        activeKey="kitchen"
        onChange={(next) => {
          if (next === 'tables') navigate(PATHS.TABLES)
        }}
      />

      <KitchenTicketBoard
        tickets={kitchenTickets}
        onAdvanceTicket={(id, status) => {
          advanceKitchenTicket(id, status)
          notify('បានធ្វើបច្ចុប្បន្នភាពស្ថានភាពផ្ទះបាយ')
        }}
      />
    </div>
  )
}

export default KitchenPage
