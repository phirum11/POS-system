import React from 'react'
import Table from '../../../components/ui/Table'
import Badge from '../../../components/ui/Badge'
import { useCurrency } from '../../../hooks/useCurrency'

const ProductTable = ({ products = [], onEdit }) => {
  const { formatKHR } = useCurrency()

  const columns = [
    {
      key: 'name',
      label: 'ឈ្មោះផលិតផល',
      render: (row) => <span className="font-medium">{row.name}</span>,
    },
    { key: 'sku', label: 'SKU' },
    { key: 'categoryLabel', label: 'ប្រភេទ' },
    {
      key: 'price',
      label: 'តម្លៃលក់',
      render: (row) => formatKHR(row.price),
    },
    {
      key: 'stock',
      label: 'ក្នុងស្តុក',
      render: (row) => row.stock ?? 0,
    },
    {
      key: 'status',
      label: 'ស្ថានភាព',
      render: (row) => {
        const isLow = (Number(row.stock) || 0) <= (Number(row.minStock) || 5)
        return <Badge tone={isLow ? 'amber' : 'mint'}>{isLow ? 'ស្តុកទាប' : 'កំពុងលក់'}</Badge>
      },
    },
  ]

  return (
    <Table
      columns={columns}
      data={products}
      onRowClick={onEdit}
      emptyTitle="មិនទាន់មានផលិតផល"
      emptyDescription="ចុច + បន្ថែមផលិតផល ឬនាំចូលឯកសារ CSV"
    />
  )
}

export default ProductTable
