import React, { useMemo, useState } from 'react'
import { ArrowRight, LayoutGrid, Package, Pencil, Plus, TriangleAlert, Wallet } from 'lucide-react'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import SearchInput from '../components/ui/SearchInput'
import Tabs from '../components/ui/Tabs'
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

const InventoryPage = () => {
  const {
    branch,
    inventory,
    suppliers,
    transfers,
    receiveStock,
    adjustStock,
    transferStock,
    addPurchaseOrder,
    notify,
  } = useApp()
  const { formatKHR } = useCurrency()

  const [activeTab, setActiveTab] = useState('stock')
  const [query, setQuery] = useState('')
  const [selectedStock, setSelectedStock] = useState(null)
  const [receiveOpen, setReceiveOpen] = useState(false)
  const [adjustOpen, setAdjustOpen] = useState(false)
  const [transferOpen, setTransferOpen] = useState(false)
  const [poOpen, setPoOpen] = useState(false)
  const [lowOpen, setLowOpen] = useState(false)

  const lowStockItems = useMemo(
    () => inventory.filter((item) => (Number(item.quantity) || 0) > 0 && (Number(item.quantity) || 0) <= (Number(item.minQuantity) || 5)),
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

  const kpis = [
    {
      key: 'count',
      label: 'ទំនិញក្នុងបញ្ជី',
      value: String(inventory.length),
      sub: branch?.name || '',
      icon: Package,
      dark: true,
    },
    {
      key: 'low',
      label: 'ស្តុកទាប',
      value: String(lowStockItems.length),
      sub: 'ត្រូវការបញ្ជាទិញ',
      subTone: 'text-[var(--color-red)]',
      icon: TriangleAlert,
      dark: false,
    },
    {
      key: 'out',
      label: 'អស់ពីស្តុក',
      value: String(outOfStockCount),
      sub: 'ត្រូវបំពេញស្តុក',
      subTone: 'text-[var(--color-red)]',
      icon: LayoutGrid,
      dark: false,
    },
    {
      key: 'value',
      label: 'តម្លៃស្តុក',
      value: formatKHR(totalStockValue),
      sub: 'តម្លៃទិញសរុប',
      subTone: 'text-[var(--color-brand)]',
      icon: Wallet,
      dark: false,
    },
  ]

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[28px] sm:text-[32px] font-bold text-[var(--color-ink)]">ស្តុកទំនិញ</h1>
          <p className="mt-1 text-sm text-[var(--color-muted)]">
            តាមដានស្តុកទំនិញតាមសាខា និងអ្នកផ្គត់ផ្គង់
          </p>
        </div>

        <Button variant="primary" onClick={() => setReceiveOpen(true)}>
          <Plus className="h-4 w-4" strokeWidth={2} />
          <span>ទទួលទំនិញ</span>
        </Button>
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

      <Tabs items={INVENTORY_TABS} activeKey={activeTab} onChange={setActiveTab} />

      {activeTab === 'stock' ? (
        <div className="flex flex-wrap items-center gap-2.5">
          <SearchInput
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ស្វែងរកឈ្មោះ ឬលេខ SKU"
          />
          <Button variant="outline" onClick={() => setLowOpen(true)}>
            <TriangleAlert className="h-4 w-4 text-[var(--color-brand)]" strokeWidth={1.8} />
            <span>ស្តុកទាប</span>
          </Button>
          <Button variant="outline" onClick={() => setAdjustOpen(true)}>
            <Pencil className="h-4 w-4" strokeWidth={1.8} />
            <span>កែចំនួន</span>
          </Button>
          <Button variant="outline" onClick={() => setTransferOpen(true)}>
            <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
            <span>ផ្ទេរស្តុក</span>
          </Button>
        </div>
      ) : null}

      <InventoryTable
        activeTab={activeTab}
        stockItems={filteredStock}
        suppliers={suppliers}
        transfers={transfers}
        onSelectStock={(row) => {
          setSelectedStock(row)
          setAdjustOpen(true)
        }}
      />

      {activeTab === 'suppliers' ? (
        <div>
          <Button variant="primary" onClick={() => setPoOpen(true)}>
            <Plus className="h-4 w-4" strokeWidth={2} />
            <span>បញ្ជាទិញពីអ្នកផ្គត់ផ្គង់</span>
          </Button>
        </div>
      ) : null}

      <ReceiveStockDialog
        open={receiveOpen}
        onClose={() => setReceiveOpen(false)}
        branchName={branch?.name || ''}
        onConfirm={(payload) => {
          receiveStock(payload)
          notify('បានកត់ត្រាការទទួលទំនិញ')
        }}
      />
      <AdjustStockDialog
        key={selectedStock?.sku || (adjustOpen ? 'open' : 'closed')}
        open={adjustOpen}
        onClose={() => {
          setAdjustOpen(false)
          setSelectedStock(null)
        }}
        initialItem={selectedStock}
        onConfirm={(payload) => {
          adjustStock(payload)
          notify('បានកែចំនួនស្តុក')
        }}
      />
      <TransferStockDialog
        open={transferOpen}
        onClose={() => setTransferOpen(false)}
        onConfirm={(payload) => {
          transferStock(payload)
          notify('បានកត់ត្រាការផ្ទេរស្តុក')
        }}
      />
      <PurchaseOrderDialog
        open={poOpen}
        onClose={() => setPoOpen(false)}
        onConfirm={(payload) => {
          addPurchaseOrder(payload)
          notify('បានបង្កើតការបញ្ជាទិញ')
        }}
      />
      <LowStockDialog open={lowOpen} onClose={() => setLowOpen(false)} items={lowStockItems} />
    </div>
  )
}

export default InventoryPage
