import React, { useMemo, useState } from 'react'
import { Download, ListFilter, Plus, RefreshCw, Star, Users } from 'lucide-react'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import SearchInput from '../components/ui/SearchInput'
import Pagination from '../components/ui/Pagination'
import ExportDialog from '../components/shared/ExportDialog'
import {
  AddCustomerDialog,
  CustomerDetailDialog,
  CustomerTable,
  MembershipTiersDialog,
} from '../features/customers'
import { useApp } from '../store/contexts'

const CustomersPage = () => {
  const { customers, addCustomer, notify } = useApp()

  const [query, setQuery] = useState('')
  const [tierFilter, setTierFilter] = useState('all')
  const [page, setPage] = useState(1)
  const [addOpen, setAddOpen] = useState(false)
  const [selectedCustomer, setSelectedCustomer] = useState(null)
  const [tiersOpen, setTiersOpen] = useState(false)
  const [exportOpen, setExportOpen] = useState(false)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return customers.filter((c) => {
      if (tierFilter !== 'all' && c.tier !== tierFilter) return false
      if (!q) return true
      return c.name?.toLowerCase().includes(q) || c.phone?.toLowerCase().includes(q)
    })
  }, [customers, tierFilter, query])

  const pageSize = 8
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize)

  const activeMembers = customers.filter((c) => (Number(c.points) || 0) > 0).length
  const totalPoints = customers.reduce((sum, c) => sum + (Number(c.points) || 0), 0)

  const kpis = [
    {
      key: 'total',
      label: 'អតិថិជនសរុប',
      value: String(customers.length),
      sub: 'បញ្ជីអតិថិជន',
      icon: Users,
      dark: true,
    },
    {
      key: 'active',
      label: 'សមាជិកសកម្ម',
      value: String(activeMembers),
      sub: `ពិន្ទុសរុប ${totalPoints}`,
      icon: Star,
      dark: false,
    },
    {
      key: 'returning',
      label: 'អតិថិជនត្រឡប់មកវិញ',
      value: '0%',
      sub: 'ក្នុង ៣០ ថ្ងៃចុងក្រោយ',
      icon: RefreshCw,
      dark: false,
    },
  ]

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[28px] sm:text-[32px] font-bold text-[var(--color-ink)]">អតិថិជន</h1>
          <p className="mt-1 text-sm text-[var(--color-muted)]">
            រក្សាទុកទំនាក់ទំនង ប្រវត្តិទិញ និងពិន្ទុសមាជិក
          </p>
        </div>

        <Button variant="primary" onClick={() => setAddOpen(true)}>
          <Plus className="h-4 w-4" strokeWidth={2} />
          <span>បន្ថែមអតិថិជន</span>
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {kpis.map((card) => {
          const Icon = card.icon
          return (
            <Card key={card.key} dark={card.dark} className="p-5 flex flex-col justify-between gap-3">
              <div className="flex items-start justify-between gap-2">
                <span
                  className={
                    card.dark
                      ? 'text-xs sm:text-sm text-[var(--color-dark-text)]'
                      : 'text-xs sm:text-sm text-[var(--color-muted)]'
                  }
                >
                  {card.label}
                </span>
                <span
                  className={
                    card.dark
                      ? 'flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[var(--color-dark-hover)] text-[var(--color-lime)]'
                      : 'flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[var(--color-mint)] text-[var(--color-brand)]'
                  }
                >
                  <Icon className="h-4 w-4" strokeWidth={1.8} />
                </span>
              </div>
              <div>
                <p className="text-2xl sm:text-[28px] font-bold leading-tight">{card.value}</p>
                <p
                  className={
                    card.dark
                      ? 'mt-1.5 text-xs text-[var(--color-lime)]'
                      : 'mt-1.5 text-xs text-[var(--color-brand)]'
                  }
                >
                  {card.sub}
                </p>
              </div>
            </Card>
          )
        })}
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <SearchInput
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setPage(1)
          }}
          placeholder="ស្វែងរកតាមឈ្មោះ ឬលេខទូរស័ព្ទ"
        />
        <Button variant="outline" onClick={() => setTiersOpen(true)}>
          <ListFilter className="h-4 w-4" strokeWidth={1.8} />
          <span>កម្រិតសមាជិក</span>
        </Button>
        <Button variant="outline" onClick={() => setExportOpen(true)}>
          <Download className="h-4 w-4" strokeWidth={1.8} />
          <span>នាំចេញ</span>
        </Button>
      </div>

      <CustomerTable customers={paginated} onSelect={setSelectedCustomer} />

      <Pagination
        page={page}
        totalPages={totalPages}
        totalItems={filtered.length}
        showingCount={paginated.length}
        onPageChange={setPage}
      />

      <AddCustomerDialog
        open={addOpen}
        onClose={() => setAddOpen(false)}
        onAdd={(customer) => {
          addCustomer(customer)
          notify('បានបន្ថែមអតិថិជនថ្មី')
        }}
      />
      <CustomerDetailDialog
        open={Boolean(selectedCustomer)}
        onClose={() => setSelectedCustomer(null)}
        customer={selectedCustomer}
      />
      <MembershipTiersDialog
        open={tiersOpen}
        onClose={() => setTiersOpen(false)}
        initialTier={tierFilter}
        onApply={(tier) => {
          setTierFilter(tier)
          setPage(1)
        }}
      />
      <ExportDialog
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        title="នាំចេញបញ្ជីអតិថិជន"
        subtitle="ទាញយកបញ្ជីអតិថិជនជាឯកសារ CSV"
        countLabel={`អតិថិជនសរុប ${filtered.length}`}
        onConfirm={() => {
          setExportOpen(false)
          notify('បាននាំចេញបញ្ជីអតិថិជនរួចរាល់')
        }}
      />
    </div>
  )
}

export default CustomersPage
