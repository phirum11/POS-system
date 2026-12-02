import React, { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Clock, Download, ListFilter, Store } from 'lucide-react'
import Button from '../components/ui/Button'
import SearchInput from '../components/ui/SearchInput'
import Tabs from '../components/ui/Tabs'
import Pagination from '../components/ui/Pagination'
import ExportDialog from '../components/shared/ExportDialog'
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
  const { transactions, refundTransaction, notify } = useApp()
  const { resumeHeldOrder } = useCart()
  const { t } = useI18n()

  const [query, setQuery] = useState('')
  const [statusTab, setStatusTab] = useState('all')
  const [methodFilter, setMethodFilter] = useState('all')
  const [page, setPage] = useState(1)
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
    return transactions.filter((tx) => {
      if (statusTab !== 'all' && tx.status !== statusTab) return false
      if (methodFilter !== 'all' && tx.paymentMethod !== methodFilter) return false
      if (!q) return true
      return (
        String(tx.orderNumber || tx.id).toLowerCase().includes(q) ||
        tx.customerName?.toLowerCase().includes(q)
      )
    })
  }, [transactions, statusTab, methodFilter, query])

  const pageSize = 8
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize)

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
        <Button variant="outline">
          <Clock className="h-4 w-4 text-[var(--color-brand)]" strokeWidth={1.8} />
          <span>{t('common.today')}</span>
        </Button>
        <Button variant="outline">
          <Store className="h-4 w-4 text-[var(--color-brand)]" strokeWidth={1.8} />
          <span>{t('common.allBranches')}</span>
        </Button>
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
        page={page}
        totalPages={totalPages}
        totalItems={filtered.length}
        showingCount={paginated.length}
        onPageChange={setPage}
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
          setExportOpen(false)
          notify(t('transactions.exportedToast'))
        }}
      />
    </div>
  )
}

export default TransactionsPage
