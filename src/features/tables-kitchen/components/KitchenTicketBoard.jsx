import React from 'react'
import { Check } from 'lucide-react'
import Card from '../../../components/ui/Card'
import Badge from '../../../components/ui/Badge'
import Button from '../../../components/ui/Button'
import { KITCHEN_COLUMNS } from '../../../config/constants'
import { useI18n } from '../../../i18n'

const KitchenTicketBoard = ({ tickets = [], onAdvanceTicket }) => {
  const { t } = useI18n()

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-start">
      {KITCHEN_COLUMNS.map((col) => {
        const colTickets = tickets.filter((tk) => tk.status === col.id)
        return (
          <Card key={col.id} className="p-4 space-y-3 min-h-[360px]">
            <div className="flex items-center justify-between gap-2 pb-1">
              <h3 className="text-lg font-bold text-[var(--color-ink)]">{t(col.labelKey)}</h3>
              <Badge tone={col.badgeTone}>{colTickets.length}</Badge>
            </div>

            {colTickets.length === 0 ? (
              <div className="rounded-[12px] border border-dashed border-[var(--color-border)] bg-[var(--color-subtle)]/50 py-12 text-center text-xs text-[var(--color-muted)]">
                {t('tables.noTickets')}
              </div>
            ) : (
              colTickets.map((ticket) => (
                <div
                  key={ticket.id}
                  className="rounded-[14px] border border-[var(--color-border)] bg-[var(--color-white)] p-4 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[var(--color-ink)]">
                      #{ticket.orderNumber} · {ticket.targetLabel}
                    </span>
                    <span className="text-xs text-[var(--color-muted)]">
                      {ticket.elapsedLabel || t('tables.justNow')}
                    </span>
                  </div>

                  <ul className="space-y-1 text-sm text-[var(--color-text)]">
                    {(ticket.items || []).map((item, idx) => (
                      <li key={idx}>
                        {item.quantity} × {item.name}
                      </li>
                    ))}
                  </ul>

                  {col.id === 'new' ? (
                    <Button
                      variant="outline"
                      onClick={() => onAdvanceTicket?.(ticket.id, 'preparing')}
                      className="w-full"
                    >
                      <Check className="h-4 w-4" strokeWidth={1.8} />
                      <span>{t('tables.startPreparing')}</span>
                    </Button>
                  ) : col.id === 'preparing' ? (
                    <Button
                      variant="primary"
                      onClick={() => onAdvanceTicket?.(ticket.id, 'ready')}
                      className="w-full"
                    >
                      <Check className="h-4 w-4" strokeWidth={1.8} />
                      <span>{t('tables.markReady')}</span>
                    </Button>
                  ) : (
                    <Badge tone="mint">{t('tables.readyForPickup')}</Badge>
                  )}
                </div>
              ))
            )}
          </Card>
        )
      })}
    </div>
  )
}

export default KitchenTicketBoard
