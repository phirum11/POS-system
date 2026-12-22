import React, { useId, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BarChart3, TrendingUp } from 'lucide-react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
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
import { combineClassNames } from '../../../utils/combineClassNames'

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

function SalesTooltip({ active, payload, metric, formatKHR, formatUSD, t }) {
  if (!active || !payload?.length) return null
  const point = payload[0]?.payload
  if (!point) return null

  const primaryAmount = metric === 'profit' ? point.profit : point.value

  return (
    <div className="rounded-[8px] border border-[var(--color-border)] bg-[var(--color-white)] px-3.5 py-2.5 shadow-md whitespace-nowrap">
      <p className="text-[11px] font-medium text-[var(--color-quiet)]">
        {point.fullLabel || point.label}
      </p>
      {metric === 'orders' ? (
        <p className="mt-1 text-sm font-bold text-[var(--color-ink)] tabular-nums">
          {t('dashboard.chartOrdersCount', { count: point.orders })}
        </p>
      ) : (
        <div className="mt-1 flex items-baseline gap-2 tabular-nums">
          <span className="text-sm font-bold text-[var(--color-ink)]">
            {formatKHR(primaryAmount)}
          </span>
          <span className="text-[11px] text-[var(--color-muted)]">
            {formatUSD(primaryAmount)}
          </span>
        </div>
      )}
      <div className="mt-1.5 flex items-center gap-2 border-t border-[var(--color-border)] pt-1.5 text-[11px] text-[var(--color-muted)] tabular-nums">
        <span>
          {metric === 'profit' ? t('dashboard.metricSales') : t('dashboard.metricProfit')}:{' '}
          <strong className="font-medium text-[var(--color-ink)]">
            {formatKHR(metric === 'profit' ? point.value : point.profit)}
          </strong>
        </span>
        <span className="text-[var(--color-border)]">|</span>
        <span>{t('dashboard.chartOrdersCount', { count: point.orders })}</span>
      </div>
    </div>
  )
}

const DailySalesChart = ({ points = [], subtitle, showReportsLink = true }) => {
  const navigate = useNavigate()
  const gradientId = useId()
  const { formatKHR, formatUSD } = useCurrency()
  const { t } = useI18n()

  const [chartType, setChartType] = useState('bar')
  const [metric, setMetric] = useState('value')
  const [hoveredIndex, setHoveredIndex] = useState(null)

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

  const summaryTotal = useMemo(
    () => chartData.reduce((sum, item) => sum + (Number(item[metric]) || 0), 0),
    [chartData, metric],
  )

  const peakIndex = useMemo(() => {
    if (chartData.length === 0) return -1
    let bestIdx = 0
    let bestVal = -Infinity
    chartData.forEach((item, idx) => {
      const val = Number(item[metric]) || 0
      if (val > bestVal) {
        bestVal = val
        bestIdx = idx
      }
    })
    return bestVal > 0 ? bestIdx : -1
  }, [chartData, metric])

  const metricTabs = [
    { id: 'value', label: t('dashboard.metricSales') },
    { id: 'profit', label: t('dashboard.metricProfit') },
    { id: 'orders', label: t('dashboard.metricOrders') },
  ]

  const renderTooltip = (props) => (
    <SalesTooltip
      {...props}
      metric={metric}
      formatKHR={formatKHR}
      formatUSD={formatUSD}
      t={t}
    />
  )

  const commonMargin = { top: 8, right: 8, left: -8, bottom: 0 }

  return (
    <Card className="p-5 flex flex-col justify-between min-h-[340px]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-baseline gap-2.5 flex-wrap">
            <h3 className="text-base font-bold text-[var(--color-ink)]">
              {t('dashboard.dailySalesTitle')}
            </h3>
            {chartData.length > 0 ? (
              <span className="text-xs font-medium text-[var(--color-muted)] tabular-nums">
                {isOrders
                  ? t('dashboard.chartOrdersCount', { count: summaryTotal })
                  : formatKHR(summaryTotal)}
              </span>
            ) : null}
          </div>
          <p className="mt-0.5 text-xs text-[var(--color-quiet)]">{resolvedSubtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <div className="flex items-center rounded-[6px] border border-[var(--color-border)] bg-[var(--color-subtle)] p-0.5">
            {metricTabs.map((tab) => {
              const active = metric === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setMetric(tab.id)}
                  className={combineClassNames(
                    'rounded-[4px] px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer',
                    active
                      ? 'bg-[var(--color-white)] text-[var(--color-ink)] shadow-xs'
                      : 'text-[var(--color-muted)] hover:text-[var(--color-ink)]',
                  )}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>

          <div className="flex items-center rounded-[6px] border border-[var(--color-border)] bg-[var(--color-subtle)] p-0.5">
            <button
              type="button"
              onClick={() => setChartType('bar')}
              aria-label={t('dashboard.chartTypeBar')}
              aria-pressed={chartType === 'bar'}
              className={combineClassNames(
                'flex h-7 w-7 items-center justify-center rounded-[4px] transition-colors cursor-pointer',
                chartType === 'bar'
                  ? 'bg-[var(--color-white)] text-[var(--color-ink)] shadow-xs'
                  : 'text-[var(--color-muted)] hover:text-[var(--color-ink)]',
              )}
            >
              <BarChart3 className="h-3.5 w-3.5" strokeWidth={1.9} />
            </button>
            <button
              type="button"
              onClick={() => setChartType('area')}
              aria-label={t('dashboard.chartTypeArea')}
              aria-pressed={chartType === 'area'}
              className={combineClassNames(
                'flex h-7 w-7 items-center justify-center rounded-[4px] transition-colors cursor-pointer',
                chartType === 'area'
                  ? 'bg-[var(--color-white)] text-[var(--color-ink)] shadow-xs'
                  : 'text-[var(--color-muted)] hover:text-[var(--color-ink)]',
              )}
            >
              <TrendingUp className="h-3.5 w-3.5" strokeWidth={1.9} />
            </button>
          </div>

          {showReportsLink ? (
            <Button variant="outline" size="sm" onClick={() => navigate(PATHS.REPORTS)}>
              {t('dashboard.viewReports')}
            </Button>
          ) : null}
        </div>
      </div>

      {chartData.length === 0 ? (
        <div className="mt-5 flex h-[232px] flex-col items-center justify-center rounded-[6px] border border-dashed border-[var(--color-border)] bg-[var(--color-subtle)]/50 text-center px-4">
          <p className="text-sm font-medium text-[var(--color-ink)]">
            {t('dashboard.dailySalesEmptyTitle')}
          </p>
          <p className="mt-1 text-xs text-[var(--color-muted)]">
            {t('dashboard.dailySalesEmptyDesc')}
          </p>
        </div>
      ) : (
        <div className="mt-5 h-[232px] w-full select-none">
          <ResponsiveContainer width="100%" height="100%" minWidth={0}>
            {chartType === 'bar' ? (
              <BarChart
                data={chartData}
                margin={commonMargin}
                barCategoryGap="26%"
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <CartesianGrid vertical={false} stroke="#f1f5f9" strokeDasharray="0" />
                <XAxis
                  dataKey="label"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: 'var(--color-quiet)', fontSize: 11 }}
                  minTickGap={16}
                  dy={8}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  width={46}
                  allowDecimals={false}
                  tick={{ fill: 'var(--color-quiet)', fontSize: 11 }}
                  tickFormatter={(val) => formatCompactAxis(val, isOrders)}
                />
                <Tooltip
                  content={renderTooltip}
                  cursor={{ fill: '#f4f4f5', radius: 6 }}
                />
                <Bar
                  dataKey={metric}
                  radius={[6, 6, 2, 2]}
                  maxBarSize={36}
                  animationDuration={320}
                  onMouseEnter={(_, idx) => setHoveredIndex(idx)}
                >
                  {chartData.map((_, idx) => {
                    const isHighlighted =
                      hoveredIndex !== null ? hoveredIndex === idx : idx === peakIndex
                    return (
                      <Cell
                        key={`cell-${idx}`}
                        fill={isHighlighted ? '#18181b' : '#d4d4d8'}
                        className="transition-colors duration-150"
                      />
                    )
                  })}
                </Bar>
              </BarChart>
            ) : (
              <AreaChart data={chartData} margin={commonMargin}>
                <defs>
                  <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#18181b" stopOpacity={0.14} />
                    <stop offset="100%" stopColor="#18181b" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="#f1f5f9" strokeDasharray="0" />
                <XAxis
                  dataKey="label"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: 'var(--color-quiet)', fontSize: 11 }}
                  minTickGap={16}
                  dy={8}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  width={46}
                  allowDecimals={false}
                  tick={{ fill: 'var(--color-quiet)', fontSize: 11 }}
                  tickFormatter={(val) => formatCompactAxis(val, isOrders)}
                />
                <Tooltip
                  content={renderTooltip}
                  cursor={{
                    stroke: '#a1a1aa',
                    strokeDasharray: '3 3',
                    strokeWidth: 1,
                  }}
                />
                <Area
                  type="monotone"
                  dataKey={metric}
                  stroke="#18181b"
                  strokeWidth={2}
                  fill={`url(#${gradientId})`}
                  animationDuration={320}
                  dot={false}
                  activeDot={{
                    r: 4.5,
                    fill: '#18181b',
                    stroke: '#ffffff',
                    strokeWidth: 2,
                  }}
                />
              </AreaChart>
            )}
          </ResponsiveContainer>
        </div>
      )}
    </Card>
  )
}

export default DailySalesChart
