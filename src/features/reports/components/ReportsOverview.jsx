import React from 'react'
import { Package } from 'lucide-react'
import Card from '../../../components/ui/Card'
import KpiGrid from '../../dashboard/components/KpiGrid'
import DailySalesChart from '../../dashboard/components/DailySalesChart'
import { useCurrency } from '../../../hooks/useCurrency'
import { useI18n } from '../../../i18n'

const METHOD_BARS = [
  { id: 'khqr', labelKey: 'paymentMethods.khqr', color: 'var(--color-brand)' },
  { id: 'cash', labelKey: 'paymentMethods.cash', color: 'var(--color-green)' },
  { id: 'card', labelKey: 'paymentMethods.card', color: 'var(--color-blue)' },
  { id: 'split', labelKey: 'paymentMethods.split', color: 'var(--color-amber)' },
]

const ReportsOverview = ({
  netSales = 0,
  receiptCount = 0,
  averageOrder = 0,
  grossProfit = 0,
  dailySeries = [],
  paymentBreakdown = {},
  topProducts = [],
}) => {
  const { formatKHR } = useCurrency()
  const { t } = useI18n()

  return (
    <div className="space-y-4">
      <KpiGrid
        netSales={netSales}
        receiptCount={receiptCount}
        averageOrder={averageOrder}
        grossProfit={grossProfit}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-7">
          <DailySalesChart points={dailySeries} />
        </div>

        <Card className="lg:col-span-5 p-5">
          <h3 className="text-lg font-bold text-[var(--color-ink)]">{t('reports.paymentsByType')}</h3>
          <div className="mt-5 space-y-4">
            {METHOD_BARS.map((bar) => {
              const pct = Math.min(100, Math.max(0, Number(paymentBreakdown[bar.id]) || 0))
              return (
                <div key={bar.id} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[var(--color-ink)]">{t(bar.labelKey)}</span>
                    <span className="font-medium text-[var(--color-muted)]">{pct}%</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-[var(--color-subtle)]">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${pct}%`, backgroundColor: bar.color }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </Card>
      </div>

      <Card className="p-5">
        <h3 className="text-lg font-bold text-[var(--color-ink)]">{t('reports.topProductsTitle')}</h3>
        {topProducts.length === 0 ? (
          <p className="py-8 text-center text-sm text-[var(--color-muted)]">{t('reports.topProductsEmpty')}</p>
        ) : (
          <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
            {topProducts.slice(0, 3).map((item) => (
              <div
                key={item.id || item.name}
                className="flex items-center gap-3 rounded-[14px] bg-[var(--color-subtle)] p-3"
              >
                <div className="h-12 w-12 shrink-0 overflow-hidden rounded-[10px] bg-[var(--color-white)] flex items-center justify-center">
                  {item.image ? (
                    <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                  ) : (
                    <Package className="h-5 w-5 text-[var(--color-quiet)]" />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[var(--color-ink)] truncate">{item.name}</p>
                  <p className="text-xs text-[var(--color-muted)]">
                    {t('common.itemsCount', { count: item.count })} · {formatKHR(item.revenue)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  )
}

export default ReportsOverview
