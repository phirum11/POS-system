import React, { useMemo, useState } from 'react'
import { ChevronDown, ChevronUp, Download, Plus, RefreshCw, Star, Users } from 'lucide-react'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import SearchInput from '../components/ui/SearchInput'
import Pagination from '../components/ui/Pagination'
import ExportDialog from '../components/shared/ExportDialog'
import {
  AddCustomerDialog,
  CustomerDetailDialog,
  CustomerTable,
} from '../features/customers'
import { useApp } from '../store/contexts'
import { useI18n } from '../i18n'
import { downloadCsv } from '../utils/exportCsv'

const CustomersPage = () => {
  const { customers, addCustomer, notify } = useApp()
  const { t } = useI18n()
  
  const [query, setQuery] = useState('')
  const [tierFilter, setTierFilter] = useState('all')
  const [tierDropdownOpen, setTierDropdownOpen] = useState(false)
  const [page, setPage] = useState(1)
  const [addOpen, setAddOpen] = useState(false)
  const [selectedCustomer, setSelectedCustomer] = useState(null)

  const [exportOpen, setExportOpen] = useState(false)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return customers.filter((c) => {
      if (tierFilter !== 'all' && c.tier !== tierFilter) return false
      if (!q) return true
      return c.name?.toLowerCase().includes(q) || c.phone?.toLowerCase().includes(q)
    })
  }, [customers, tierFilter, query])

  const [pageSize, setPageSize] = useState(10)
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const safePage = Math.min(page, totalPages)
  const paginated = filtered.slice((safePage - 1) * pageSize, safePage * pageSize)

  const activeMembers = customers.filter((c) => (Number(c.points) || 0) > 0).length
  const totalPoints = customers.reduce((sum, c) => sum + (Number(c.points) || 0), 0)

  const kpis = [
    {
      key: 'total',
      label: t('customers.kpiTotal'),
      value: String(customers.length),
      sub: t('customers.kpiTotalSub'),
      icon: Users,
      dark: true,
    },
    {
      key: 'active',
      label: t('customers.kpiActive'),
      value: String(activeMembers),
      sub: t('customers.kpiActiveSub', { count: totalPoints }),
      icon: Star,
      dark: false,
    },
    {
      key: 'returning',
      label: t('customers.kpiReturning'),
      value: '0%',
      sub: t('customers.kpiReturningSub'),
      icon: RefreshCw,
      dark: false,
    },
  ]

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[28px] sm:text-[32px] font-bold text-[var(--color-ink)]">
            {t('customers.title')}
          </h1>
          <p className="mt-1 text-sm text-[var(--color-muted)]">{t('customers.subtitle')}</p>
        </div>

        <Button variant="primary" onClick={() => setAddOpen(true)}>
          <Plus className="h-4 w-4" strokeWidth={2} />
          <span>{t('customers.addCustomer')}</span>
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
                      ? 'flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] bg-[var(--color-dark-hover)] text-[var(--color-lime)]'
                      : 'flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] bg-[var(--color-mint)] text-[var(--color-brand)]'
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
          placeholder={t('customers.searchPlaceholder')}
        />
        <div
          className="relative"
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setTierDropdownOpen(false)
            }
          }}
          onKeyDown={(event) => {
            if (event.key === 'Escape') setTierDropdownOpen(false)
          }}
        >
          <Button
            variant={tierFilter !== 'all' ? 'primary' : 'outline'}
            aria-haspopup="true"
            aria-expanded={tierDropdownOpen}
            aria-controls="customer-tier-options"
            onClick={() => setTierDropdownOpen((open) => !open)}
          >
           
            <span>{t('customers.tiersBtn')}</span>
            {tierDropdownOpen ? (
              <ChevronUp className="h-4 w-4" strokeWidth={1.8} />
            ) : (
              <ChevronDown className="h-4 w-4" strokeWidth={1.8} />
            )}
          </Button>
          {tierDropdownOpen && (
            <ul
              id="customer-tier-options"
              className="absolute left-0 top-full z-30 mt-1 min-w-full w-max rounded-[6px] border border-[var(--color-border)] bg-[var(--color-white)] p-1 "
            >
              {[
                ['all', t('customers.tiers.all')],
                ['gold', t('customers.tiers.gold')],
                ['silver', t('customers.tiers.silver')],
                ['basic', t('customers.tiers.basic')],
              ].map(([tier, label]) => (
                <li key={tier}>
                  <button
                    type="button"
                    aria-pressed={tierFilter === tier}
                    className={`w-full rounded-[6px] px-3 py-2 text-left text-sm ${
                      tierFilter === tier
                        ? 'bg-[var(--color-brand)] text-white font-medium'
                        : 'text-[var(--color-ink)] hover:bg-[var(--color-subtle)]'
                    }`}
                    onClick={() => {
                      setTierFilter(tier)
                      setPage(1)
                      setTierDropdownOpen(false)
                    }}
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <Button variant="outline" onClick={() => setExportOpen(true)}>
          <Download className="h-4 w-4" strokeWidth={1.8} />
          <span>{t('common.export')}</span>
        </Button>
      </div>

      <CustomerTable customers={paginated} onSelect={setSelectedCustomer} />

      <Pagination
        page={safePage}
        totalPages={totalPages}
        totalItems={filtered.length}
        showingCount={paginated.length}
        onPageChange={setPage}
        pageSize={pageSize}
        pageSizeOptions={[8, 16, 32]}
        onPageSizeChange={(nextSize) => {
          setPageSize(nextSize)
          setPage(1)
        }}
      />

      <AddCustomerDialog
        open={addOpen}
        onClose={() => setAddOpen(false)}
        onAdd={(customer) => {
          addCustomer(customer)
          notify(t('customers.addedToast'))
        }}
      />
      <CustomerDetailDialog
        open={Boolean(selectedCustomer)}
        onClose={() => setSelectedCustomer(null)}
        customer={selectedCustomer}
      />
      <ExportDialog
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        title={t('customers.exportTitle')}
        subtitle={t('customers.exportSubtitle')}
        countLabel={t('customers.exportCount', { count: filtered.length })}
        onConfirm={() => {
          downloadCsv(
            'khmer-pos-customers.csv',
            ['Name', 'Phone', 'Tier', 'Points', 'Total Spent (KHR)', 'Last Visit'],
            filtered.map((c) => [
              c.name,
              c.phone,
              c.tier,
              c.points ?? 0,
              c.totalSpent ?? 0,
              c.lastVisit || '',
            ]),
          )
          setExportOpen(false)
          notify(t('customers.exportedToast'))
        }}
      />
    </div>
  )
}

export default CustomersPage
