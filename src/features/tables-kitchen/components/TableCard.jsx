import React from 'react'
import Card from '../../../components/ui/Card'
import Badge from '../../../components/ui/Badge'
import Button from '../../../components/ui/Button'
import { TableCounterIcon } from '../../../components/shared/Icons'
import { TABLE_STATUS_META } from '../../../config/constants'
import { useI18n } from '../../../i18n'
import { combineClassNames } from '../../../utils/combineClassNames'

const ICON_BG_BY_STATUS = {
  available: 'bg-[var(--color-success-bg)] text-[var(--color-success)]',
  occupied: 'bg-[var(--color-amber-bg)] text-[var(--color-amber)]',
  billing: 'bg-[var(--color-blue-bg)] text-[var(--color-blue)]',
}

const TableCard = ({ table, onAction }) => {
  const { t } = useI18n()
  const meta = TABLE_STATUS_META[table.status] || TABLE_STATUS_META.available

  return (
    <Card className="p-5 flex flex-col justify-between gap-4">
      <div className="flex items-start gap-3">
        <span
          className={combineClassNames(
            'flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px]',
            ICON_BG_BY_STATUS[table.status] || ICON_BG_BY_STATUS.available,
          )}
        >
          <TableCounterIcon className="h-5 w-5" strokeWidth={1.8} />
        </span>
        <div className="min-w-0">
          <h4 className="text-lg font-bold text-[var(--color-ink)] truncate">{table.name}</h4>
          <p className="text-xs text-[var(--color-muted)]">
            {table.subtitle || t('tables.seats', { count: table.seats ?? 0 })}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2">
        <Badge tone={meta.tone}>{t(meta.labelKey)}</Badge>
        <Button variant="outline" size="sm" onClick={() => onAction?.(table)}>
          {table.status === 'available' ? t('tables.openTable') : t('tables.viewOrder')}
        </Button>
      </div>
    </Card>
  )
}

export default TableCard
