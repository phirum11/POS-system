import React, { useId, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BarChart3, TrendingUp } from 'lucide-react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import Card from '../../../components/ui/Card'
import Button from '../../../components/ui/Button'
import { useCurrency } from '../../../hooks/useCurrency'
import { useI18n } from '../../../i18n'
import { PATHS } from '../../../router/paths'
import { cn } from '../../../utils/cn'

function formatCompactAxis(val, isOrders) {
  if (isOrders) return String(Math.round(val))
  if (val === 0) return '0'
  if (val >= 1000000) {
    const m = val / 1000000
    return `${Number.isInteger(m) ? m : m.toFixed(1)}M`
  }
  if (val >= 1000) {
    const k = val / 1000
    return `${Number.isInteger(k) ? k : k.toFixed(0)}k`
  }
  return String(Math.round(val))
}

function SalesTooltip({ active, payload, formatKHR, formatUSD, t }) {
  if (!active || !payload?.length) return null
  const point = payload[0]?.payload
  if (!point) return null

  return (
    <div className="rounded-[12px] border border-[var(--color-border)] bg-[var(--color-white)]/95 px-3 py-2 shadow-[0_8px_24px_rgba(17,46,37,0.12)] backdrop-blur-xs whitespace-nowrap">
      <p className="text-[11px] font-medium text-[var(--color-muted)]">
        {point.fullLabel || point.label}
      </p>
      <div className="mt-0.5 flex items-baseline gap-2">
        <span className="text-sm font-bold text-[var(--color-brand)]">
          {formatKHR(point.value)}
        </span>
        <span className="text-[11px] text-[var(--color-muted)]">
          {formatUSD(point.value)}
        </span>
      </div>
      <div className="mt-0.5 flex items-center gap-2 text-[11px] text-[var(--color-muted)]">
        <span>
          {t('dashboard.metricProfit')}: {formatKHR(point.profit)}
        </span>
        <span>·</span>
        <span>{t('dashboard.chartOrdersCount', { count: point.orders })}</span>
      </div>
    </div>
  )
}

const DailySalesChart = ({ points = [], subtitle }) => {
  const navigate = useNavigate()
  const gradientId = useId()
  const { formatKHR, formatUSD } = useCurrency()
  const { t } = useI18n()

  const [chartType, setChartType] = useState('area')
  const [metric, setMetric] = useState('value')

  const resolvedSubtitle = subtitle ?? t('dashboard.dailySalesSubtitle')
  const isOrders = metric === 'orders'

  const chartData = useMemo(
    () =>
      points.map((point) => ({
        ...point,
        value: Number(point.value) || 0,
        profit: Number(point.profit) || 0,
        orders: Number(point.orders) || 0,
      })),
    [points],
  )

  const metricTabs = [
    { id: 'value', label: t('dashboard.metricSales') },
    { id: 'profit', label: t('dashboard.metricProfit') },
    { id: 'orders', label: t('dashboard.metricOrders') },
  ]

  const renderTooltip = (props) => (
    <SalesTooltip {...props} formatKHR={formatKHR} formatUSD={formatUSD} t={t} />
  )

  const commonMargin = { top: 12, right: 12, left: 0, bottom: 0 }

  return (
    <Card className="p-5 flex flex-col justify-between min-h-[322px]">
      <div className="flex flex-wrap items-start justify-between gap-2.5">
        <div>
          <h3 className="text-lg font-bold text-[var(--color-ink)]">{t('dashboard.dailySalesTitle')}</h3>
          <p className="mt-0.5 text-xs text-[var(--color-muted)]">{resolvedSubtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <div className="flex items-center rounded-[10px] border border-[var(--color-border)] bg-[var(--color-subtle)] p-0.5">
            {metricTabs.map((tab) => {
              const active = metric === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setMetric(tab.id)}
                  className={cn(
                    'rounded-[8px] px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer',
                    active
                      ? 'bg-[var(--color-white)] text-[var(--color-brand)] shadow-xs'
                      : 'text-[var(--color-muted)] hover:text-[var(--color-ink)]',
                  )}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>

          <div className="flex items-center rounded-[10px] border border-[var(--color-border)] bg-[var(--color-subtle)] p-0.5">
            <button
              type="button"
              onClick={() => setChartType('area')}
              aria-label={t('dashboard.chartTypeArea')}
              aria-pressed={chartType === 'area'}
              className={cn(
                'flex h-7 w-7 items-center justify-center rounded-[8px] transition-colors cursor-pointer',
                chartType === 'area'
                  ? 'bg-[var(--color-white)] text-[var(--color-brand)] shadow-xs'
                  : 'text-[var(--color-muted)] hover:text-[var(--color-ink)]',
              )}
            >
              <TrendingUp className="h-3.5 w-3.5" strokeWidth={1.9} />
            </button>
            <button
              type="button"
              onClick={() => setChartType('bar')}
              aria-label={t('dashboard.chartTypeBar')}
              aria-pressed={chartType === 'bar'}
              className={cn(
                'flex h-7 w-7 items-center justify-center rounded-[8px] transition-colors cursor-pointer',
                chartType === 'bar'
                  ? 'bg-[var(--color-white)] text-[var(--color-brand)] shadow-xs'
                  : 'text-[var(--color-muted)] hover:text-[var(--color-ink)]',
              )}
            >
              <BarChart3 className="h-3.5 w-3.5" strokeWidth={1.9} />
            </button>
          </div>

          <Button variant="outline" size="sm" onClick={() => navigate(PATHS.REPORTS)}>
            {t('dashboard.viewReports')}
          </Button>
        </div>
      </div>

      {chartData.length === 0 ? (
        <div className="mt-5 flex h-[216px] flex-col items-center justify-center rounded-[12px] border border-dashed border-[var(--color-border)] bg-[var(--color-subtle)]/50 text-center px-4">
          <p className="text-sm font-medium text-[var(--color-ink)]">{t('dashboard.dailySalesEmptyTitle')}</p>
          <p className="mt-1 text-xs text-[var(--color-muted)]">{t('dashboard.dailySalesEmptyDesc')}</p>
        </div>
      ) : (
        <div className="mt-4 h-[216px] w-full select-none">
          <ResponsiveContainer width="100%" height="100%" minWidth={0}>
            {chartType === 'area' ? (
              <AreaChart data={chartData} margin={commonMargin}>
                <defs>
                  <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-brand)" stopOpacity={0.22} />
                    <stop offset="100%" stopColor="var(--color-mint)" stopOpacity={0.04} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="var(--color-border)" strokeDasharray="3 3" />
                <XAxis
                  dataKey="label"
                  axisLine={{ stroke: 'var(--color-border)' }}
                  tickLine={false}
                  tick={{ fill: 'var(--color-muted)', fontSize: 11 }}
                  minTickGap={16}
                  dy={6}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  width={44}
                  allowDecimals={false}
                  tick={{ fill: 'var(--color-muted)', fontSize: 11 }}
                  tickFormatter={(val) => formatCompactAxis(val, isOrders)}
                />
                <Tooltip
                  content={renderTooltip}
                  cursor={{
                    stroke: 'var(--color-brand)',
                    strokeDasharray: '3 3',
                    strokeOpacity: 0.45,
                    strokeWidth: 1.2,
                  }}
                />
                <Area
                  type="monotone"
                  dataKey={metric}
                  stroke="var(--color-brand)"
                  strokeWidth={2.5}
                  fill={`url(#${gradientId})`}
                  animationDuration={350}
                  dot={
                    chartData.length <= 14
                      ? {
                          r: 4,
                          fill: 'var(--color-brand)',
                          stroke: 'var(--color-white)',
                          strokeWidth: 1.5,
                        }
                      : false
                  }
                  activeDot={{
                    r: 5.5,
                    fill: 'var(--color-brand)',
                    stroke: 'var(--color-white)',
                    strokeWidth: 2,
                  }}
                />
              </AreaChart>
            ) : (
              <BarChart data={chartData} margin={commonMargin}>
                <CartesianGrid vertical={false} stroke="var(--color-border)" strokeDasharray="3 3" />
                <XAxis
                  dataKey="label"
                  axisLine={{ stroke: 'var(--color-border)' }}
                  tickLine={false}
                  tick={{ fill: 'var(--color-muted)', fontSize: 11 }}
                  minTickGap={16}
                  dy={6}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  width={44}
                  allowDecimals={false}
                  tick={{ fill: 'var(--color-muted)', fontSize: 11 }}
                  tickFormatter={(val) => formatCompactAxis(val, isOrders)}
                />
                <Tooltip
                  content={renderTooltip}
                  cursor={{ fill: 'var(--color-mint)', fillOpacity: 0.45 }}
                />
                <Bar
                  dataKey={metric}
                  fill="var(--color-green)"
                  radius={[5, 5, 0, 0]}
                  maxBarSize={28}
                  animationDuration={350}
                  activeBar={{ fill: 'var(--color-brand)' }}
                />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      )}
    </Card>
  )
}

export default DailySalesChart
