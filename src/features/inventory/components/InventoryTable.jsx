import React from 'react'
import { Pencil, Trash2 } from 'lucide-react'
import Table from '../../../components/ui/Table'
import Badge from '../../../components/ui/Badge'
import Button from '../../../components/ui/Button'
import { useI18n } from '../../../i18n'

const InventoryTable = ({
  activeTab = 'stock',
  stockItems = [],
  suppliers = [],
  transfers = [],
  onSelectStock,
  onEditStock,
  onDeleteStock,
}) => {
  const { t } = useI18n()

  if (activeTab === 'suppliers') {
    const supplierCols = [
      {
        key: 'name',
        label: t('inventory.supplierCols.name'),
        render: (row) => <span className="font-medium">{row.name}</span>,
      },
      { key: 'phone', label: t('inventory.supplierCols.phone') },
      { key: 'categoryLabel', label: t('inventory.supplierCols.category') },
      { key: 'lastOrderAt', label: t('inventory.supplierCols.lastOrder') },
      {
        key: 'status',
        label: t('inventory.supplierCols.status'),
        render: (row) => <Badge tone="mint">{row.statusLabel || t('inventory.statusActive')}</Badge>,
      },
    ]
    return (
      <Table
        columns={supplierCols}
        data={suppliers}
        emptyTitle={t('inventory.suppliersEmptyTitle')}
        emptyDescription={t('inventory.suppliersEmptyDesc')}
      />
    )
  }

  if (activeTab === 'transfers') {
    const transferCols = [
      {
        key: 'code',
        label: t('inventory.transferCols.code'),
        render: (row) => <span className="font-medium">{row.code || row.id}</span>,
      },
      { key: 'fromBranch', label: t('inventory.transferCols.fromBranch') },
      { key: 'toBranch', label: t('inventory.transferCols.toBranch') },
      { key: 'itemSummary', label: t('inventory.transferCols.items') },
      {
        key: 'status',
        label: t('inventory.transferCols.status'),
        render: (row) => (
          <Badge tone="mint">{row.statusLabel || t('inventory.statusTransferred')}</Badge>
        ),
      },
    ]
    return (
      <Table
        columns={transferCols}
        data={transfers}
        emptyTitle={t('inventory.transfersEmptyTitle')}
        emptyDescription={t('inventory.transfersEmptyDesc')}
      />
    )
  }

  const stockCols = [
    {
      key: 'name',
      label: t('inventory.stockCols.product'),
      render: (row) => <span className="font-medium">{row.name}</span>,
    },
    { key: 'sku', label: t('inventory.stockCols.sku') },
    { key: 'branchName', label: t('inventory.stockCols.branch') },
    { key: 'quantity', label: t('inventory.stockCols.quantity') },
    { key: 'minQuantity', label: t('inventory.stockCols.minQuantity') },
    {
      key: 'status',
      label: t('inventory.stockCols.status'),
      render: (row) => {
        const qty = Number(row.quantity) || 0
        const min = Number(row.minQuantity) || 5
        const status =
          row.status || (qty <= 0 ? 'out' : qty <= min ? 'low' : 'inStock')
        const isOut = status === 'out'
        const isLow = status === 'low'
        return (
          <Badge tone={isOut ? 'red' : isLow ? 'amber' : 'mint'}>
            {isOut
              ? t('inventory.statusOut')
              : isLow
                ? t('inventory.statusLow')
                : t('inventory.statusInStock')}
          </Badge>
        )
      },
    },
    {
      key: 'actions',
      label: t('inventory.stockCols.actions'),
      headerClassName: 'text-right',
      cellClassName: 'text-right',
      render: (row) => (
        <div className="flex justify-end gap-1">
          <Button
            variant="ghost"
            size="icon"
            title={t('inventory.editStock')}
            aria-label={t('inventory.editStock')}
            onClick={(event) => {
              event.stopPropagation()
              onEditStock?.(row)
            }}
          >
            <Pencil className="h-4 w-4" strokeWidth={1.8} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-[var(--color-red)]"
            title={t('inventory.deleteStock')}
            aria-label={t('inventory.deleteStock')}
            onClick={(event) => {
              event.stopPropagation()
              onDeleteStock?.(row)
            }}
          >
            <Trash2 className="h-4 w-4" strokeWidth={1.8} />
          </Button>
        </div>
      ),
    },
  ]

  return (
    <Table
      columns={stockCols}
      data={stockItems}
      onRowClick={onSelectStock}
      emptyTitle={t('inventory.stockEmptyTitle')}
      emptyDescription={t('inventory.stockEmptyDesc')}
    />
  )
}

export default InventoryTable
