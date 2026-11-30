import React from 'react'
import Table from '../../../components/ui/Table'
import Badge from '../../../components/ui/Badge'
import { useCurrency } from '../../../hooks/useCurrency'

const TIER_MAP = {
  gold: { label: 'មាស', tone: 'amber' },
  silver: { label: 'ប្រាក់', tone: 'neutral' },
  basic: { label: 'មូលដ្ឋាន', tone: 'mint' },
}

const CustomerTable = ({ customers = [], onSelect }) => {
  const { formatKHR } = useCurrency()

  const columns = [
    { key: 'name', label: 'ឈ្មោះ', render: (row) => <span className="font-medium">{row.name}</span> },
    { key: 'phone', label: 'លេខទូរស័ព្ទ' },
    {
      key: 'tier',
      label: 'កម្រិតសមាជិក',
      render: (row) => {
        const tier = TIER_MAP[row.tier] || TIER_MAP.basic
        return <Badge tone={tier.tone}>{tier.label}</Badge>
      },
    },
    { key: 'points', label: 'ពិន្ទុ', render: (row) => row.points ?? 0 },
    { key: 'totalSpent', label: 'ចំណាយសរុប', render: (row) => formatKHR(row.totalSpent || 0) },
    { key: 'lastVisit', label: 'មកចុងក្រោយ' },
  ]

  return (
    <Table
      columns={columns}
      data={customers}
      onRowClick={onSelect}
      emptyTitle="មិនទាន់មានអតិថិជន"
      emptyDescription="ចុច + បន្ថែមអតិថិជន ដើម្បីរក្សាទុកទំនាក់ទំនង និងពិន្ទុសមាជិក"
    />
  )
}

export default CustomerTable
