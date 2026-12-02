import React from 'react'
import Table from '../../../components/ui/Table'
import Badge from '../../../components/ui/Badge'
import { useCurrency } from '../../../hooks/useCurrency'
import { PRODUCT_CATEGORIES } from '../../../config/constants'
import { useI18n } from '../../../i18n'

const ProductTable = ({ products = [], onEdit }) => {
  const { formatKHR } = useCurrency()
  const { t } = useI18n()

  const getCategoryLabel = (row) => {
    const match = PRODUCT_CATEGORIES.find((cat) => cat.id === row.category)
    return match ? t(match.labelKey) : row.categoryLabel || ''
  }

  const columns = [
    {
      key: 'name',
      label: t('products.columns.name'),
      render: (row) => <span className="font-medium">{row.name}</span>,
    },
    { key: 'sku', label: t('products.columns.sku') },
    {
      key: 'categoryLabel',
      label: t('products.columns.category'),
      render: getCategoryLabel,
    },
    {
      key: 'price',
      label: t('products.columns.price'),
      render: (row) => formatKHR(row.price),
    },
    {
      key: 'stock',
      label: t('products.columns.stock'),
      render: (row) => row.stock ?? 0,
    },
    {
      key: 'status',
      label: t('products.columns.status'),
      render: (row) => {
        const isLow = (Number(row.stock) || 0) <= (Number(row.minStock) || 5)
        return (
          <Badge tone={isLow ? 'amber' : 'mint'}>
            {isLow ? t('products.statusLow') : t('products.statusActive')}
          </Badge>
        )
      },
    },
  ]

  return (
    <Table
      columns={columns}
      data={products}
      onRowClick={onEdit}
      emptyTitle={t('products.emptyTitle')}
      emptyDescription={t('products.emptyDesc')}
    />
  )
}

export default ProductTable
