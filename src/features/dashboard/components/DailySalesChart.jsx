import React from 'react'
import { useNavigate } from 'react-router-dom'
import Card from '../../../components/ui/Card'
import Button from '../../../components/ui/Button'
import { useI18n } from '../../../i18n'
import { PATHS } from '../../../router/paths'

const DailySalesChart = ({ points = [], subtitle }) => {
  const navigate = useNavigate()
  const { t } = useI18n()
  const resolvedSubtitle = subtitle ?? t('dashboard.dailySalesSubtitle')

  const width = 640
  const height = 220
  const padX = 28
  const padY = 20
  const maxVal = Math.max(1, ...points.map((p) => Number(p.value) || 0))

  const coords = points.map((point, index) => {
    const x =
      points.length <= 1
        ? width / 2
        : padX + (index * (width - padX * 2)) / (points.length - 1)
    const y = height - padY - ((Number(point.value) || 0) / maxVal) * (height - padY * 2)
    return { ...point, x, y }
  })

  const linePath =
    coords.length > 0
      ? coords.map((c, idx) => `${idx === 0 ? 'M' : 'L'} ${c.x} ${c.y}`).join(' ')
      : ''

  const areaPath =
    coords.length > 0
      ? `${linePath} L ${coords[coords.length - 1].x} ${height - padY} L ${coords[0].x} ${height - padY} Z`
      : ''

  return (
    <Card className="p-5 flex flex-col justify-between">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-[var(--color-ink)]">{t('dashboard.dailySalesTitle')}</h3>
          <p className="mt-0.5 text-xs text-[var(--color-muted)]">{resolvedSubtitle}</p>
        </div>
        <Button variant="outline" size="sm" onClick={() => navigate(PATHS.REPORTS)}>
          {t('dashboard.viewReports')}
        </Button>
      </div>

      {coords.length === 0 ? (
        <div className="mt-6 flex h-[210px] flex-col items-center justify-center rounded-[12px] border border-dashed border-[var(--color-border)] bg-[var(--color-subtle)]/50 text-center px-4">
          <p className="text-sm font-medium text-[var(--color-ink)]">{t('dashboard.dailySalesEmptyTitle')}</p>
          <p className="mt-1 text-xs text-[var(--color-muted)]">{t('dashboard.dailySalesEmptyDesc')}</p>
        </div>
      ) : (
        <div className="mt-4">
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-[210px] overflow-visible">
            {[0.25, 0.5, 0.75, 1].map((ratio) => {
              const y = height - padY - ratio * (height - padY * 2)
              return (
                <line
                  key={ratio}
                  x1={padX}
                  x2={width - padX}
                  y1={y}
                  y2={y}
                  stroke="var(--color-border)"
                  strokeWidth="1"
                />
              )
            })}
            <path d={areaPath} fill="var(--color-mint)" opacity="0.7" />
            <path d={linePath} fill="none" stroke="var(--color-brand)" strokeWidth="2.5" />
            {coords.map((c, idx) => (
              <circle
                key={c.label || idx}
                cx={c.x}
                cy={c.y}
                r="4"
                fill="var(--color-brand)"
                stroke="var(--color-white)"
                strokeWidth="1.5"
              />
            ))}
          </svg>
          <div className="mt-2 flex items-center justify-between px-4 text-xs text-[var(--color-muted)]">
            {coords.map((c, idx) => (
              <span key={c.label || idx}>{c.label}</span>
            ))}
          </div>
        </div>
      )}
    </Card>
  )
}

export default DailySalesChart
