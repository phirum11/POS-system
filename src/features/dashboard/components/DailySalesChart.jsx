import React, { useId, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BarChart3, TrendingUp } from 'lucide-react'
import Card from '../../../components/ui/Card'
import Button from '../../../components/ui/Button'
import { useCurrency } from '../../../hooks/useCurrency'
import { useI18n } from '../../../i18n'
import { PATHS } from '../../../router/paths'
import { cn } from '../../../utils/cn'

function getNiceMax(rawMax, isIntegerCount) {
  if (rawMax <= 0) return isIntegerCount ? 4 : 10000
  if (isIntegerCount) {
    return Math.max(3, Math.ceil(rawMax / 3) * 3)
  }
  const mag = 10 ** Math.floor(Math.log10(rawMax))
  const norm = rawMax / mag
  let step = 10
  if (norm <= 1.2) step = 1.2
  else if (norm <= 1.5) step = 1.5
  else if (norm <= 2) step = 2
  else if (norm <= 3) step = 3
  else if (norm <= 4.5) step = 4.5
  else if (norm <= 6) step = 6
  else if (norm <= 7.5) step = 7.5
  return Math.max(3000, Math.ceil((step * mag) / 3) * 3)
}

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

const DailySalesChart = ({ points = [], subtitle }) => {
  const navigate = useNavigate()
  const gradientId = useId()
  const { formatKHR, formatUSD } = useCurrency()
  const { t } = useI18n()

  const [chartType, setChartType] = useState('area')
  const [metric, setMetric] = useState('value')
  const [hoveredIndex, setHoveredIndex] = useState(null)
  const [pinnedIndex, setPinnedIndex] = useState(null)

  const resolvedSubtitle = subtitle ?? t('dashboard.dailySalesSubtitle')
  const isOrders = metric === 'orders'

  const width = 640
  const height = 216
  const padLeft = 46
  const padRight = 16
  const padTop = 18
  const padBottom = 26
  const plotWidth = width - padLeft - padRight
  const plotHeight = height - padTop - padBottom
  const baselineY = height - padBottom

  const safeActiveIndex = useMemo(() => {
    const idx = hoveredIndex ?? pinnedIndex
    if (idx == null || idx < 0 || idx >= points.length) return null
    return idx
  }, [hoveredIndex, pinnedIndex, points.length])

  const { coords, axisMax, step } = useMemo(() => {
    if (points.length === 0) {
      return { coords: [], axisMax: 1, step: plotWidth }
    }
    const rawMax = Math.max(0, ...points.map((p) => Number(p[metric]) || 0))
    const computedMax = getNiceMax(rawMax, isOrders)
    const colStep = plotWidth / points.length

    const mapped = points.map((point, index) => {
      const metricValue = Number(point[metric]) || 0
      const x = padLeft + (index + 0.5) * colStep
      const ratio = computedMax > 0 ? Math.min(1, metricValue / computedMax) : 0
      const y = baselineY - ratio * plotHeight
      return {
        ...point,
        metricValue,
        x,
        y,
        barHeight: Math.max(metricValue > 0 ? 4 : 0, ratio * plotHeight),
      }
    })

    return { coords: mapped, axisMax: computedMax, step: colStep }
  }, [points, metric, isOrders, plotWidth, plotHeight, baselineY])

  const linePath =
    coords.length > 0
      ? coords.map((c, idx) => `${idx === 0 ? 'M' : 'L'} ${c.x} ${c.y}`).join(' ')
      : ''

  const areaPath =
    coords.length > 0
      ? `${linePath} L ${coords[coords.length - 1].x} ${baselineY} L ${coords[0].x} ${baselineY} Z`
      : ''

  const activeCoord = safeActiveIndex != null ? coords[safeActiveIndex] : null
  const barWidth = Math.min(26, Math.max(6, step * 0.52))

  const metricTabs = [
    { id: 'value', label: t('dashboard.metricSales') },
    { id: 'profit', label: t('dashboard.metricProfit') },
    { id: 'orders', label: t('dashboard.metricOrders') },
  ]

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

      {coords.length === 0 ? (
        <div className="mt-5 flex h-[216px] flex-col items-center justify-center rounded-[12px] border border-dashed border-[var(--color-border)] bg-[var(--color-subtle)]/50 text-center px-4">
          <p className="text-sm font-medium text-[var(--color-ink)]">{t('dashboard.dailySalesEmptyTitle')}</p>
          <p className="mt-1 text-xs text-[var(--color-muted)]">{t('dashboard.dailySalesEmptyDesc')}</p>
        </div>
      ) : (
        <div
          className="relative mt-4 select-none"
          onMouseLeave={() => setHoveredIndex(null)}
        >
          {activeCoord ? (
            <div
              style={{
                left: `${Math.min(82, Math.max(18, (activeCoord.x / width) * 100))}%`,
              }}
              className="pointer-events-none absolute top-0 z-10 -translate-x-1/2 rounded-[12px] border border-[var(--color-border)] bg-[var(--color-white)]/95 px-3 py-2 shadow-[0_8px_24px_rgba(17,46,37,0.12)] backdrop-blur-xs whitespace-nowrap"
            >
              <p className="text-[11px] font-medium text-[var(--color-muted)]">
                {activeCoord.fullLabel || activeCoord.label}
              </p>
              <div className="mt-0.5 flex items-baseline gap-2">
                <span className="text-sm font-bold text-[var(--color-brand)]">
                  {formatKHR(activeCoord.value ?? 0)}
                </span>
                <span className="text-[11px] text-[var(--color-muted)]">
                  {formatUSD(activeCoord.value ?? 0)}
                </span>
              </div>
              <div className="mt-0.5 flex items-center gap-2 text-[11px] text-[var(--color-muted)]">
                <span>
                  {t('dashboard.metricProfit')}: {formatKHR(activeCoord.profit ?? 0)}
                </span>
                <span>·</span>
                <span>{t('dashboard.chartOrdersCount', { count: activeCoord.orders ?? 0 })}</span>
              </div>
            </div>
          ) : null}

          <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-[216px] overflow-visible">
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--color-brand)" stopOpacity="0.22" />
                <stop offset="100%" stopColor="var(--color-mint)" stopOpacity="0.06" />
              </linearGradient>
            </defs>

            {[0, 1 / 3, 2 / 3, 1].map((ratio) => {
              const y = baselineY - ratio * plotHeight
              const tickVal = axisMax * ratio
              return (
                <g key={ratio}>
                  <line
                    x1={padLeft}
                    x2={width - padRight}
                    y1={y}
                    y2={y}
                    stroke="var(--color-border)"
                    strokeDasharray={ratio === 0 ? undefined : '3 3'}
                    strokeWidth="1"
                  />
                  <text
                    x={padLeft - 8}
                    y={y + 3.5}
                    textAnchor="end"
                    fill="var(--color-muted)"
                    fontSize="11"
                  >
                    {formatCompactAxis(tickVal, isOrders)}
                  </text>
                </g>
              )
            })}

            {activeCoord ? (
              <line
                x1={activeCoord.x}
                x2={activeCoord.x}
                y1={padTop}
                y2={baselineY}
                stroke="var(--color-brand)"
                strokeDasharray="3 3"
                strokeOpacity="0.45"
                strokeWidth="1.2"
              />
            ) : null}

            {chartType === 'area' ? (
              <>
                <path d={areaPath} fill={`url(#${gradientId})`} />
                <path
                  d={linePath}
                  fill="none"
                  stroke="var(--color-brand)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {coords.map((c, idx) => {
                  const isActive = idx === safeActiveIndex
                  return (
                    <g key={c.key || idx}>
                      {isActive ? (
                        <circle
                          cx={c.x}
                          cy={c.y}
                          r="9"
                          fill="var(--color-brand)"
                          fillOpacity="0.14"
                        />
                      ) : null}
                      <circle
                        cx={c.x}
                        cy={c.y}
                        r={isActive ? 5.5 : points.length > 14 ? 2.5 : 4}
                        fill="var(--color-brand)"
                        stroke="var(--color-white)"
                        strokeWidth={isActive ? 2 : 1.5}
                      />
                    </g>
                  )
                })}
              </>
            ) : (
              coords.map((c, idx) => {
                const isActive = idx === safeActiveIndex
                return (
                  <rect
                    key={c.key || idx}
                    x={c.x - barWidth / 2}
                    y={baselineY - c.barHeight}
                    width={barWidth}
                    height={c.barHeight}
                    rx={Math.min(5, barWidth / 2)}
                    fill={isActive ? 'var(--color-brand)' : 'var(--color-green)'}
                    fillOpacity={safeActiveIndex == null || isActive ? 0.92 : 0.45}
                  />
                )
              })
            )}

            {coords.map((c, idx) => {
              const showTick = c.showLabel !== false
              const isActive = idx === safeActiveIndex
              return showTick || isActive ? (
                <text
                  key={`lbl-${c.key || idx}`}
                  x={c.x}
                  y={height - 6}
                  textAnchor="middle"
                  fill={isActive ? 'var(--color-brand)' : 'var(--color-muted)'}
                  fontWeight={isActive ? '600' : '400'}
                  fontSize="11"
                >
                  {c.label}
                </text>
              ) : null
            })}

            {coords.map((c, idx) => (
              <rect
                key={`hit-${c.key || idx}`}
                x={c.x - step / 2}
                y={0}
                width={step}
                height={height}
                fill="transparent"
                className="cursor-pointer focus:outline-none"
                tabIndex={0}
                aria-label={`${c.fullLabel || c.label}: ${formatKHR(c.value ?? 0)}`}
                onMouseEnter={() => setHoveredIndex(idx)}
                onFocus={() => setHoveredIndex(idx)}
                onBlur={() => setHoveredIndex(null)}
                onClick={() => setPinnedIndex((prev) => (prev === idx ? null : idx))}
              />
            ))}
          </svg>
        </div>
      )}
    </Card>
  )
}

export default DailySalesChart
