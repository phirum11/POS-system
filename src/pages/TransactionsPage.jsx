import React, { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Clock, Download, ListFilter, Store } from 'lucide-react'
import Button from '../components/ui/Button'
import SearchInput from '../components/ui/SearchInput'
import Select from '../components/ui/Select'
import Tabs from '../components/ui/Tabs'
import Pagination from '../components/ui/Pagination'
import ExportDialog from '../components/shared/ExportDialog'
import { filterTransactionsByRange } from '../features/reports/reportRanges'
import { downloadCsv } from '../utils/exportCsv'
import {
  RefundDialog,
  TransactionDetailDialog,
  TransactionFilterDialog,
  TransactionTable,
} from '../features/transactions'
import { TRANSACTION_STATUS_TABS } from '../config/constants'
import { useApp, useCart } from '../store/contexts'
import { useI18n } from '../i18n'
import { PATHS } from '../router/paths'

const TransactionsPage = () => {
  const navigate = useNavigate()
  const { transactions, branches, refundTransaction, notify } = useApp()
  const { resumeHeldOrder } = useCart()
  const { t } = useI18n()

  const [query, setQuery] = useState('')
  const [statusTab, setStatusTab] = useState('all')
  const [methodFilter, setMethodFilter] = useState('all')
  const [dateRange, setDateRange] = useState('all')
  const [branchFilter, setBranchFilter] = useState('all')
  const [todayDate] = useState(() => new Date())
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(8)
  const [selectedTx, setSelectedTx] = useState(null)
  const [refundTx, setRefundTx] = useState(null)
  const [filterOpen, setFilterOpen] = useState(false)
  const [exportOpen, setExportOpen] = useState(false)

  const statusTabs = useMemo(
    () => TRANSACTION_STATUS_TABS.map((item) => ({ ...item, label: t(item.labelKey) })),
    [t],
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const base =
      dateRange === 'all'
        ? transactions
        : filterTransactionsByRange(transactions, dateRange, todayDate)

    return base.filter((tx) => {
      if (statusTab !== 'all' && tx.status !== statusTab) return false
      if (methodFilter !== 'all' && tx.paymentMethod !== methodFilter) return false
      if (branchFilter !== 'all' && tx.branchName !== branchFilter) return false
      if (!q) return true
      return (
        String(tx.orderNumber || tx.id).toLowerCase().includes(q) ||
        tx.customerName?.toLowerCase().includes(q)
      )
    })
  }, [transactions, dateRange, todayDate, statusTab, methodFilter, branchFilter, query])

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const safePage = Math.min(page, totalPages)
  const paginated = filtered.slice((safePage - 1) * pageSize, safePage * pageSize)

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[28px] sm:text-[32px] font-bold text-[var(--color-ink)]">
            {t('transactions.title')}
          </h1>
          <p className="mt-1 text-sm text-[var(--color-muted)]">{t('transactions.subtitle')}</p>
        </div>

        <Button variant="primary" onClick={() => setExportOpen(true)}>
          <Download className="h-4 w-4" strokeWidth={1.8} />
          <span>{t('common.export')}</span>
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <SearchInput
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setPage(1)
          }}
          placeholder={t('transactions.searchPlaceholder')}
        />
        <Select
          aria-label={t('reportRanges.ariaLabel')}
          icon={Clock}
          iconClassName="text-[var(--color-brand)]"
          value={dateRange}
          onChange={(e) => {
            setDateRange(e.target.value)
            setPage(1)
          }}
          options={[
            { value: 'all', label: t('reportRanges.all') },
            { value: 'today', label: t('reportRanges.today') },
            { value: '7d', label: t('reportRanges.7d') },
            { value: '30d', label: t('reportRanges.30d') },
          ]}
          containerClassName="w-auto min-w-[148px]"
        />
        <Select
          aria-label={t('common.allBranches')}
          icon={Store}
          iconClassName="text-[var(--color-brand)]"
          value={branchFilter}
          onChange={(e) => {
            setBranchFilter(e.target.value)
            setPage(1)
          }}
          options={[
            { value: 'all', label: t('common.allBranches') },
            ...branches.map((b) => ({ value: b.name, label: b.name })),
          ]}
          containerClassName="w-auto min-w-[165px]"
        />
        <Button variant="outline" onClick={() => setFilterOpen(true)}>
          <ListFilter className="h-4 w-4" strokeWidth={1.8} />
          <span>{t('common.filter')}</span>
        </Button>
      </div>

      <Tabs
        items={statusTabs}
        activeKey={statusTab}
        onChange={(next) => {
          setStatusTab(next)
          setPage(1)
        }}
      />

      <TransactionTable transactions={paginated} onSelect={setSelectedTx} />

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

      <TransactionDetailDialog
        open={Boolean(selectedTx)}
        onClose={() => setSelectedTx(null)}
        transaction={selectedTx}
        onRequestRefund={(tx) => {
          setSelectedTx(null)
          setRefundTx(tx)
        }}
        onResumeHeld={(tx) => {
          resumeHeldOrder(tx.id)
          setSelectedTx(null)
          navigate(PATHS.REGISTER)
        }}
      />

      <RefundDialog
        open={Boolean(refundTx)}
        onClose={() => setRefundTx(null)}
        transaction={refundTx}
        onConfirmRefund={(id, meta) => {
          refundTransaction(id, meta)
          notify(t('transactions.refundedToast'))
        }}
      />

      <TransactionFilterDialog
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        initialMethod={methodFilter}
        onApply={({ paymentMethod }) => {
          setMethodFilter(paymentMethod)
          setPage(1)
        }}
      />

      <ExportDialog
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        title={t('transactions.exportTitle')}
        subtitle={t('transactions.exportSubtitle')}
        countLabel={t('transactions.exportCount', { count: filtered.length })}
        onConfirm={() => {
          downloadCsv(
            'khmer-pos-transactions.csv',
            ['Receipt', 'Created At', 'Customer', 'Branch', 'Method', 'Status', 'Total (KHR)', 'Profit (KHR)'],
            filtered.map((tx) => [
              tx.orderNumber || tx.id,
              tx.createdAt || '',
              tx.customerName || '',
              tx.branchName || '',
              tx.paymentMethodLabel || tx.paymentMethod || '',
              tx.status || '',
              tx.total ?? 0,
              tx.profit ?? 0,
            ]),
          )
          setExportOpen(false)
          notify(t('transactions.exportedToast'))
        }}
      />
    </div>
  )
}

export default TransactionsPage
