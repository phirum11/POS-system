import React from 'react'
import { Package } from 'lucide-react'
import Card from '../../../components/ui/Card'
import KpiGrid from '../../dashboard/components/KpiGrid'
import DailySalesChart from '../../dashboard/components/DailySalesChart'
import { useCurrency } from '../../../hooks/useCurrency'
import { useI18n } from '../../../i18n'

const METHOD_BARS = [
  { id: 'khqr', labelKey: 'paymentMethods.khqr', color: '#18181b' },
  { id: 'cash', labelKey: 'paymentMethods.cash', color: '#16a34a' },
  { id: 'card', labelKey: 'paymentMethods.card', color: '#2563eb' },
  { id: 'split', labelKey: 'paymentMethods.split', color: '#d97706' },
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

  const methodsWithPct = METHOD_BARS.map((bar) => ({
    ...bar,
    pct: Math.min(100, Math.max(0, Number(paymentBreakdown[bar.id]) || 0)),
  }))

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
          <DailySalesChart points={dailySeries} showReportsLink={false} />
        </div>

        <Card className="lg:col-span-5 p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="text-base font-bold text-[var(--color-ink)]">
                {t('reports.paymentsByType')}
              </h3>
              <span className="text-xs text-[var(--color-quiet)] tabular-nums">100%</span>
            </div>

            {/* Segmented stacked summary bar */}
            <div className="mt-4 flex h-2.5 w-full overflow-hidden rounded-full bg-[var(--color-subtle)] gap-[2px]">
              {methodsWithPct.map((bar) =>
                bar.pct > 0 ? (
                  <div
                    key={bar.id}
                    className="h-full first:rounded-l-full last:rounded-r-full transition-all duration-300"
                    style={{ width: `${bar.pct}%`, backgroundColor: bar.color }}
                  />
                ) : null,
              )}
            </div>

            {/* Clean tabular breakdown */}
            <div className="mt-5 divide-y divide-[var(--color-border)]/70">
              {methodsWithPct.map((bar) => (
                <div key={bar.id} className="py-3 first:pt-0 last:pb-0 space-y-2">
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: bar.color }}
                      />
                      <span className="truncate text-[var(--color-ink)]">{t(bar.labelKey)}</span>
                    </div>
                    <span className="font-semibold text-[var(--color-ink)] tabular-nums">
                      {bar.pct}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--color-subtle)]">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{ width: `${bar.pct}%`, backgroundColor: bar.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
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
                className="flex items-center gap-3 rounded-[6px] bg-[var(--color-subtle)] p-3"
              >
                <div className="h-12 w-12 shrink-0 overflow-hidden rounded-[6px] bg-[var(--color-white)] flex items-center justify-center">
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
