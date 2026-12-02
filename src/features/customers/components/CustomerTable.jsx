import React from 'react'
import Table from '../../../components/ui/Table'
import Badge from '../../../components/ui/Badge'
import { useCurrency } from '../../../hooks/useCurrency'
import { useI18n } from '../../../i18n'

const TIER_MAP = {
  gold: { labelKey: 'customers.tiers.gold', tone: 'amber' },
  silver: { labelKey: 'customers.tiers.silver', tone: 'neutral' },
  basic: { labelKey: 'customers.tiers.basic', tone: 'mint' },
}

const CustomerTable = ({ customers = [], onSelect }) => {
  const { formatKHR } = useCurrency()
  const { t } = useI18n()

  const columns = [
    {
      key: 'name',
      label: t('customers.columns.name'),
      render: (row) => <span className="font-medium">{row.name}</span>,
    },
    { key: 'phone', label: t('customers.columns.phone') },
    {
      key: 'tier',
      label: t('customers.columns.tier'),
      render: (row) => {
        const tier = TIER_MAP[row.tier] || TIER_MAP.basic
        return <Badge tone={tier.tone}>{t(tier.labelKey)}</Badge>
      },
    },
    { key: 'points', label: t('customers.columns.points'), render: (row) => row.points ?? 0 },
    {
      key: 'totalSpent',
      label: t('customers.columns.totalSpent'),
      render: (row) => formatKHR(row.totalSpent || 0),
    },
    { key: 'lastVisit', label: t('customers.columns.lastVisit') },
  ]

  return (
    <Table
      columns={columns}
      data={customers}
      onRowClick={onSelect}
      emptyTitle={t('customers.emptyTitle')}
      emptyDescription={t('customers.emptyDesc')}
    />
  )
}

export default CustomerTable
