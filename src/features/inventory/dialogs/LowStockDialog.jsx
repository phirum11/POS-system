import React from 'react'
import { TriangleAlert } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Badge from '../../../components/ui/Badge'
import Button from '../../../components/ui/Button'
import { useI18n } from '../../../i18n'

const LowStockDialog = ({ open, onClose, items = [] }) => {
  const { t } = useI18n()

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={t('inventory.lowStockDialog.title')}
      subtitle={t('inventory.lowStockDialog.subtitle')}
      footer={
        <Button variant="primary" onClick={onClose} className="w-full">
          {t('common.close')}
        </Button>
      }
    >
      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-[14px] border border-[var(--color-border)] bg-[var(--color-subtle)] p-6 text-center">
          <TriangleAlert className="h-6 w-6 text-[var(--color-muted)]" />
          <p className="mt-2 text-sm text-[var(--color-muted)]">{t('inventory.lowStockDialog.empty')}</p>
        </div>
      ) : (
        <div className="divide-y divide-[var(--color-border)] max-h-60 overflow-y-auto">
          {items.map((item) => (
            <div key={item.id || item.sku} className="flex items-center justify-between py-2.5 text-sm">
              <div>
                <p className="font-medium text-[var(--color-ink)]">{item.name}</p>
                <p className="text-xs text-[var(--color-muted)]">{item.sku}</p>
              </div>
              <Badge tone="amber">
                {t('inventory.lowStockDialog.remaining', { count: item.quantity ?? 0 })}
              </Badge>
            </div>
          ))}
        </div>
      )}
    </Dialog>
  )
}

export default LowStockDialog
