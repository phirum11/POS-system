import React, { useMemo, useState } from 'react'
import { Check, Clock } from 'lucide-react'
import Badge from '../../../components/ui/Badge'
import Button from '../../../components/ui/Button'
import Table from '../../../components/ui/Table'
import { KITCHEN_COLUMNS } from '../../../config/constants'
import { useI18n } from '../../../i18n'
import { combineClassNames } from '../../../utils/combineClassNames'

const STATUS_ORDER = { new: 0, preparing: 1, ready: 2 }

const KitchenTicketBoard = ({ tickets = [], onAdvanceTicket }) => {
  const { t } = useI18n()
  const [statusFilter, setStatusFilter] = useState('all')

  const statusMetaMap = useMemo(
    () =>
      Object.fromEntries(
        KITCHEN_COLUMNS.map((col) => [
          col.id,
          { label: t(col.labelKey), tone: col.badgeTone },
        ]),
      ),
    [t],
  )

  const counts = useMemo(() => {
    const map = { all: tickets.length, new: 0, preparing: 0, ready: 0 }
    for (const tk of tickets) {
      if (tk.status in map) map[tk.status] += 1
    }
    return map
  }, [tickets])

  const filteredTickets = useMemo(() => {
    const list =
      statusFilter === 'all'
        ? tickets
        : tickets.filter((tk) => tk.status === statusFilter)
    return [...list].sort(
      (a, b) => (STATUS_ORDER[a.status] ?? 9) - (STATUS_ORDER[b.status] ?? 9),
    )
  }, [statusFilter, tickets])

  const filterItems = useMemo(
    () => [
      { id: 'all', label: t('tables.filterAll'), count: counts.all },
      ...KITCHEN_COLUMNS.map((col) => ({
        id: col.id,
        label: t(col.labelKey),
        count: counts[col.id] ?? 0,
      })),
    ],
    [counts, t],
  )

  const columns = useMemo(
    () => [
      {
        key: 'orderNumber',
        label: t('tables.kitchenCols.order'),
        cellClassName: 'whitespace-nowrap font-semibold text-[var(--color-ink)]',
        render: (ticket) => `#${ticket.orderNumber}`,
      },
      {
        key: 'targetLabel',
        label: t('tables.kitchenCols.table'),
        cellClassName: 'whitespace-nowrap font-medium text-[var(--color-ink)]',
        render: (ticket) => ticket.targetLabel,
      },
      {
        key: 'items',
        label: t('tables.kitchenCols.items'),
        cellClassName: 'min-w-[240px]',
        render: (ticket) => (
          <div className="flex flex-wrap gap-1.5">
            {(ticket.items || []).map((item, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-1 rounded-[4px] border border-[var(--color-border)] bg-[var(--color-subtle)]/70 px-2 py-0.5 text-xs text-[var(--color-ink)]"
              >
                <span className="font-semibold">{item.quantity} ×</span>
                <span>{item.name}</span>
              </span>
            ))}
          </div>
        ),
      },
      {
        key: 'elapsedLabel',
        label: t('tables.kitchenCols.time'),
        cellClassName: 'whitespace-nowrap text-xs text-[var(--color-muted)]',
        render: (ticket) => (
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-[var(--color-quiet)]" strokeWidth={1.8} />
            <span>{ticket.elapsedLabel || t('tables.justNow')}</span>
          </span>
        ),
      },
      {
        key: 'status',
        label: t('tables.kitchenCols.status'),
        cellClassName: 'whitespace-nowrap',
        render: (ticket) => {
          const meta = statusMetaMap[ticket.status] || {
            label: ticket.status,
            tone: 'neutral',
          }
          return <Badge tone={meta.tone}>{meta.label}</Badge>
        },
      },
      {
        key: 'action',
        label: t('tables.kitchenCols.action'),
        headerClassName: 'text-right',
        cellClassName: 'whitespace-nowrap text-right',
        render: (ticket) => {
          if (ticket.status === 'new') {
            return (
              <Button
                variant="outline"
                size="sm"
                onClick={() => onAdvanceTicket?.(ticket.id, 'preparing')}
              >
                <Check className="h-3.5 w-3.5" strokeWidth={1.8} />
                <span>{t('tables.startPreparing')}</span>
              </Button>
            )
          }
          if (ticket.status === 'preparing') {
            return (
              <Button
                variant="primary"
                size="sm"
                onClick={() => onAdvanceTicket?.(ticket.id, 'ready')}
              >
                <Check className="h-3.5 w-3.5" strokeWidth={1.8} />
                <span>{t('tables.markReady')}</span>
              </Button>
            )
          }
          return <Badge tone="mint">{t('tables.readyForPickup')}</Badge>
        },
      },
    ],
    [onAdvanceTicket, statusMetaMap, t],
  )

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        {filterItems.map((item) => {
          const isActive = statusFilter === item.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setStatusFilter(item.id)}
              className={combineClassNames(
                'inline-flex items-center gap-2 rounded-[6px] border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                isActive
                  ? 'border-[var(--color-brand)] bg-[var(--color-brand)] text-white'
                  : 'border-[var(--color-border)] bg-[var(--color-white)] text-[var(--color-muted)] hover:bg-[var(--color-subtle)] hover:text-[var(--color-ink)]',
              )}
            >
              <span>{item.label}</span>
              <span
                className={combineClassNames(
                  'rounded-[4px] px-1.5 py-0.5 text-[11px] leading-none',
                  isActive
                    ? 'bg-white/20 text-white'
                    : 'bg-[var(--color-subtle)] text-[var(--color-ink)]',
                )}
              >
                {item.count}
              </span>
            </button>
          )
        })}
      </div>

      <Table
        columns={columns}
        data={filteredTickets}
        emptyTitle={t('tables.noTickets')}
        emptyDescription={t('tables.noTicketsDesc')}
      />
    </div>
  )
}

export default KitchenTicketBoard
