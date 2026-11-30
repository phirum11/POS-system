import React from 'react'
import { ChevronRight } from 'lucide-react'
import Table from '../../../components/ui/Table'
import Badge from '../../../components/ui/Badge'

const InventoryTable = ({ activeTab = 'stock', stockItems = [], suppliers = [], transfers = [], onSelectStock }) => {
  if (activeTab === 'suppliers') {
    const supplierCols = [
      { key: 'name', label: 'អ្នកផ្គត់ផ្គង់', render: (row) => <span className="font-medium">{row.name}</span> },
      { key: 'phone', label: 'ទំនាក់ទំនង' },
      { key: 'categoryLabel', label: 'ប្រភេទទំនិញ' },
      { key: 'lastOrderAt', label: 'ការទទួលចុងក្រោយ' },
      {
        key: 'status',
        label: 'ស្ថានភាព',
        render: (row) => <Badge tone="mint">{row.statusLabel || 'សកម្ម'}</Badge>,
      },
    ]
    return (
      <Table
        columns={supplierCols}
        data={suppliers}
        emptyTitle="មិនទាន់មានអ្នកផ្គត់ផ្គង់"
        emptyDescription="បញ្ជីអ្នកផ្គត់ផ្គង់នឹងបង្ហាញនៅទីនេះ"
      />
    )
  }

  if (activeTab === 'transfers') {
    const transferCols = [
      { key: 'code', label: 'លេខផ្ទេរ', render: (row) => <span className="font-medium">{row.code || row.id}</span> },
      { key: 'fromBranch', label: 'ពីសាខា' },
      { key: 'toBranch', label: 'ទៅសាខា' },
      { key: 'itemSummary', label: 'ទំនិញ' },
      {
        key: 'status',
        label: 'ស្ថានភាព',
        render: (row) => <Badge tone="mint">{row.statusLabel || 'បានផ្ទេរ'}</Badge>,
      },
    ]
    return (
      <Table
        columns={transferCols}
        data={transfers}
        emptyTitle="មិនទាន់មានប្រវត្តិផ្ទេរស្តុក"
        emptyDescription="ការផ្ទេរស្តុករវាងសាខានឹងបង្ហាញនៅទីនេះ"
      />
    )
  }

  const stockCols = [
    { key: 'name', label: 'ផលិតផល', render: (row) => <span className="font-medium">{row.name}</span> },
    { key: 'sku', label: 'SKU' },
    { key: 'branchName', label: 'សាខា' },
    { key: 'quantity', label: 'ចំនួនមាន' },
    { key: 'minQuantity', label: 'ចំនួនអប្បបរមា' },
    {
      key: 'status',
      label: 'ស្ថានភាព',
      render: (row) => {
        const qty = Number(row.quantity) || 0
        const min = Number(row.minQuantity) || 5
        const isOut = qty <= 0
        const isLow = qty > 0 && qty <= min
        return (
          <div className="flex items-center justify-between gap-2">
            <Badge tone={isOut ? 'red' : isLow ? 'amber' : 'mint'}>
              {isOut ? 'អស់ពីស្តុក' : isLow ? 'ស្តុកដែលនៅសល់តិច' : 'មានក្នុងស្តុក'}
            </Badge>
            <ChevronRight className="h-4 w-4 text-[var(--color-muted)]" />
          </div>
        )
      },
    },
  ]

  return (
    <Table
      columns={stockCols}
      data={stockItems}
      onRowClick={onSelectStock}
      emptyTitle="មិនទាន់មានទិន្នន័យនៅក្នុងស្តុក"
      emptyDescription="ស្តុកទំនិញតាមសាខានីមួយៗនឹងត្រូវបានបង្ហាញនៅទីនេះ"
    />
  )
}

export default InventoryTable
