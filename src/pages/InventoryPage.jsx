import React, { useMemo, useState } from 'react'
import { ArrowRight, LayoutGrid, Package, Plus, Trash2, TriangleAlert, Wallet } from 'lucide-react'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import SearchInput from '../components/ui/SearchInput'
import Tabs from '../components/ui/Tabs'
import Pagination from '../components/ui/Pagination'
import ConfirmDialog from '../components/shared/ConfirmDialog'
import {
  AdjustStockDialog,
  InventoryTable,
  LowStockDialog,
  PurchaseOrderDialog,
  ReceiveStockDialog,
  TransferStockDialog,
} from '../features/inventory'
import { INVENTORY_TABS } from '../config/constants'
import { useApp } from '../store/contexts'
import { useCurrency } from '../hooks/useCurrency'
import { useI18n } from '../i18n'

const InventoryPage = () => {
  const {
    branch,
    inventory,
    products,
    suppliers,
    transfers,
    receiveStock,
    adjustStock,
    deleteInventoryItem,
    transferStock,
    addPurchaseOrder,
    notify,
  } = useApp()
  const { formatKHR } = useCurrency()
  const { t } = useI18n()

  const [activeTab, setActiveTab] = useState('stock')
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [selectedStock, setSelectedStock] = useState(null)
  const [stockToDelete, setStockToDelete] = useState(null)
  const [receiveOpen, setReceiveOpen] = useState(false)
  const [adjustOpen, setAdjustOpen] = useState(false)
  const [transferOpen, setTransferOpen] = useState(false)
  const [poOpen, setPoOpen] = useState(false)
  const [lowOpen, setLowOpen] = useState(false)

  const inventoryTabs = useMemo(
    () => INVENTORY_TABS.map((item) => ({ ...item, label: t(item.labelKey) })),
    [t],
  )

  const lowStockItems = useMemo(
    () =>
      inventory.filter(
        (item) => (Number(item.quantity) || 0) > 0 && (Number(item.quantity) || 0) <= (Number(item.minQuantity) || 5),
      ),
    [inventory],
  )
  const outOfStockCount = useMemo(
    () => inventory.filter((item) => (Number(item.quantity) || 0) <= 0).length,
    [inventory],
  )
  const totalStockValue = useMemo(
    () => inventory.reduce((sum, item) => sum + (Number(item.quantity) || 0) * (Number(item.cost) || 0), 0),
    [inventory],
  )

  const filteredStock = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return inventory
    return inventory.filter(
      (i) => i.name?.toLowerCase().includes(q) || i.sku?.toLowerCase().includes(q),
    )
  }, [inventory, query])

  const activeItems = activeTab === 'suppliers' ? suppliers : activeTab === 'transfers' ? transfers : filteredStock
  const totalPages = Math.max(1, Math.ceil(activeItems.length / pageSize))
  const safePage = Math.min(page, totalPages)
  const pagedStart = (safePage - 1) * pageSize
  const pagedStock = filteredStock.slice(pagedStart, pagedStart + pageSize)
  const pagedSuppliers = suppliers.slice(pagedStart, pagedStart + pageSize)
  const pagedTransfers = transfers.slice(pagedStart, pagedStart + pageSize)
  const showingCount = activeTab === 'suppliers' ? pagedSuppliers.length : activeTab === 'transfers' ? pagedTransfers.length : pagedStock.length

  const kpis = [
    {
      key: 'count',
      label: t('inventory.kpiInCatalog'),
      value: String(inventory.length),
      sub: branch?.name || '',
      icon: Package,
      dark: true,
    },
    {
      key: 'low',
      label: t('inventory.kpiLow'),
      value: String(lowStockItems.length),
      sub: t('inventory.kpiLowSub'),
      subTone: 'text-[var(--color-red)]',
      icon: TriangleAlert,
      dark: false,
    },
    {
      key: 'out',
      label: t('inventory.kpiOut'),
      value: String(outOfStockCount),
      sub: t('inventory.kpiOutSub'),
      subTone: 'text-[var(--color-red)]',
      icon: LayoutGrid,
      dark: false,
    },
    {
      key: 'value',
      label: t('inventory.kpiValue'),
      value: formatKHR(totalStockValue),
      sub: t('inventory.kpiValueSub'),
      subTone: 'text-[var(--color-brand)]',
      icon: Wallet,
      dark: false,
    },
  ]

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[28px] sm:text-[32px] font-bold text-[var(--color-ink)]">
            {t('inventory.title')}
          </h1>
          <p className="mt-1 text-sm text-[var(--color-muted)]">{t('inventory.subtitle')}</p>
        </div>
        
      </div>

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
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
                      : `mt-1.5 text-xs ${card.subTone}`
                  }
                >
                  {card.sub}
                </p>
              </div>
            </Card>
          )
        })}
      </div>
      
      <div className="flex justify-between items-center gap-2.5">
        <Tabs
          items={inventoryTabs}
          activeKey={activeTab}
          onChange={(tab) => {
            setActiveTab(tab)
            setPage(1)
          }}
        />
        {activeTab === 'suppliers' ? (
          <Button variant="primary" onClick={() => setPoOpen(true)}>
            <Plus className="h-4 w-4" strokeWidth={2} />
            <span>{t('inventory.poBtn')}</span>
          </Button>
        ) : null}
      </div>

      
      {activeTab === 'stock' ? (
        <div className="flex flex-wrap items-center gap-2.5">
          <SearchInput
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setPage(1)
            }}
            placeholder={t('inventory.searchPlaceholder')}
          />
          <Button variant="outline" onClick={() => setLowOpen(true)}>
            <TriangleAlert className="h-4 w-4 text-[var(--color-brand)]" strokeWidth={1.8} />
            <span>{t('inventory.lowStockBtn')}</span>
          </Button>
          <Button variant="primary" onClick={() => setReceiveOpen(true)}>
            <Plus className="h-4 w-4" strokeWidth={1.8} />
            <span>{t('inventory.addStockBtn')}</span>
          </Button>
          <Button variant="outline" onClick={() => setTransferOpen(true)}>
            <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
            <span>{t('inventory.transferBtn')}</span>
          </Button>
        </div>
      ) : null}

      <InventoryTable
        activeTab={activeTab}
        stockItems={pagedStock}
        suppliers={pagedSuppliers}
        transfers={pagedTransfers}
        onSelectStock={(row) => {
          setSelectedStock(row)
          setAdjustOpen(true)
        }}
        onEditStock={(row) => {
          setSelectedStock(row)
          setAdjustOpen(true)
        }}
        onDeleteStock={setStockToDelete}
      />

      <Pagination
        page={safePage}
        totalPages={totalPages}
        totalItems={activeItems.length}
        showingCount={showingCount}
        onPageChange={setPage}
        pageSize={pageSize}
        pageSizeOptions={[10, 20, 50]}
        onPageSizeChange={(nextSize) => {
          setPageSize(nextSize)
          setPage(1)
        }}
      />

      <ReceiveStockDialog
        key={branch?.name || 'no-branch'}
        open={receiveOpen}
        onClose={() => setReceiveOpen(false)}
        branchName={branch?.name || ''}
        onConfirm={(payload) => {
          const searchValue = payload.sku.trim().toLowerCase()
          const searchName = payload.name.trim().toLowerCase()
          const product = products.find(
            (item) =>
              item.sku?.toLowerCase() === searchValue ||
              item.name?.toLowerCase() === searchName,
          )
          receiveStock({
            ...payload,
            sku: product?.sku || payload.sku,
            productId: product?.id,
            name: product?.name || payload.name,
            cost: product?.cost,
          })
          notify(t('inventory.receivedToast'))
        }}
      />
      <AdjustStockDialog
        key={selectedStock?.id || (adjustOpen ? 'open' : 'closed')}
        open={adjustOpen}
        onClose={() => {
          setAdjustOpen(false)
          setSelectedStock(null)
        }}
        initialItem={selectedStock}
        onConfirm={(payload) => {
          adjustStock(payload)
          notify(t('inventory.adjustedToast'))
        }}
      />
      <TransferStockDialog
        open={transferOpen}
        onClose={() => setTransferOpen(false)}
        onConfirm={(payload) => {
          transferStock(payload)
          notify(t('inventory.transferredToast'))
        }}
      />
      <PurchaseOrderDialog
        open={poOpen}
        onClose={() => setPoOpen(false)}
        onConfirm={(payload) => {
          addPurchaseOrder(payload)
          notify(t('inventory.poCreatedToast'))
        }}
      />
      <LowStockDialog open={lowOpen} onClose={() => setLowOpen(false)} items={lowStockItems} />
      <ConfirmDialog
        open={Boolean(stockToDelete)}
        onClose={() => setStockToDelete(null)}
        onConfirm={() => {
          if (!stockToDelete) return
          deleteInventoryItem(stockToDelete.id)
          notify(t('inventory.deletedToast'))
          setStockToDelete(null)
        }}
        title={t('inventory.deleteStockDialog.title')}
        description={t('inventory.deleteStockDialog.description')}
        confirmLabel={t('inventory.deleteStockDialog.confirm')}
        confirmIcon={Trash2}
        confirmVariant="danger"
      />
    </div>
  )
}

export default InventoryPage
