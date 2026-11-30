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
import { useApp } from '../store/contexts'
import { useCart } from '../store/contexts'
import { PATHS } from '../router/paths'

const TransactionsPage = () => {
  const navigate = useNavigate()
  const { transactions, refundTransaction, notify } = useApp()
  const { resumeHeldOrder } = useCart()

  const [query, setQuery] = useState('')
  const [statusTab, setStatusTab] = useState('all')
  const [methodFilter, setMethodFilter] = useState('all')
  const [page, setPage] = useState(1)
  const [selectedTx, setSelectedTx] = useState(null)
  const [refundTx, setRefundTx] = useState(null)
  const [filterOpen, setFilterOpen] = useState(false)
  const [exportOpen, setExportOpen] = useState(false)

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
          <h1 className="text-[28px] sm:text-[32px] font-bold text-[var(--color-ink)]">ប្រតិបត្តិការ</h1>
          <p className="mt-1 text-sm text-[var(--color-muted)]">
            តាមដានការលក់ បើកវិក្កយបត្ររង់ចាំ និងសងប្រាក់
          </p>
        </div>

        <Button variant="primary" onClick={() => setExportOpen(true)}>
          <Download className="h-4 w-4" strokeWidth={1.8} />
          <span>នាំចេញ</span>
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <SearchInput
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setPage(1)
          }}
          placeholder="ស្វែងរកលេខវិក្កយបត្រ ឬអតិថិជន"
        />
        <Button variant="outline">
          <Clock className="h-4 w-4 text-[var(--color-brand)]" strokeWidth={1.8} />
          <span>ថ្ងៃនេះ</span>
        </Button>
        <Button variant="outline">
          <Store className="h-4 w-4 text-[var(--color-brand)]" strokeWidth={1.8} />
          <span>សាខាទាំងអស់</span>
        </Button>
        <Button variant="outline" onClick={() => setFilterOpen(true)}>
          <ListFilter className="h-4 w-4" strokeWidth={1.8} />
          <span>តម្រង</span>
        </Button>
      </div>

      <Tabs
        items={TRANSACTION_STATUS_TABS}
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
          notify('បានសងប្រាក់វិក្កយបត្ររួចរាល់')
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
        title="នាំចេញប្រតិបត្តិការ"
        subtitle="ទាញយកបញ្ជីប្រតិបត្តិការជាឯកសារ CSV"
        countLabel={`ប្រតិបត្តិការសរុប ${filtered.length}`}
        onConfirm={() => {
          setExportOpen(false)
          notify('បាននាំចេញប្រតិបត្តិការរួចរាល់')
        }}
      />
    </div>
  )
}

export default TransactionsPage
