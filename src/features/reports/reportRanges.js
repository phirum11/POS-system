import { formatShortDate } from '../../utils/formatDate.js'

export const DEFAULT_REPORT_RANGE = '7d'

export const REPORT_RANGES = {
  today: { labelKey: 'reportRanges.today', label: 'ថ្ងៃនេះ', days: 1 },
  '7d': { labelKey: 'reportRanges.7d', label: '៧ ថ្ងៃចុងក្រោយ', days: 7 },
  '30d': { labelKey: 'reportRanges.30d', label: '៣០ ថ្ងៃចុងក្រោយ', days: 30 },
}

export function filterTransactionsByRange(transactions, range, now = new Date()) {
  const { days } = REPORT_RANGES[range] || REPORT_RANGES[DEFAULT_REPORT_RANGE]
  const start = new Date(now)
  start.setHours(0, 0, 0, 0)

  const end = new Date(start)
  end.setDate(end.getDate() + 1)
  start.setDate(start.getDate() - (days - 1))

  return transactions.filter(({ createdAt }) => {
    if (createdAt == null) return false
    const date = new Date(createdAt)
    return date >= start && date < end
  })
}

export function buildDailySeries(transactions, range, language = 'km', now = new Date()) {
  const { days } = REPORT_RANGES[range] || REPORT_RANGES[DEFAULT_REPORT_RANGE]
  const paid = filterTransactionsByRange(transactions, range, now).filter((tx) => tx.status === 'paid')
  if (paid.length === 0) return []

  const startOfDay = new Date(now)
  startOfDay.setHours(0, 0, 0, 0)

  if (days === 1) {
    const slots = [
      { key: 'h00', startHour: 0, endHour: 6, label: '00:00', fullLabel: '00:00 – 06:00' },
      { key: 'h06', startHour: 6, endHour: 9, label: '06:00', fullLabel: '06:00 – 09:00' },
      { key: 'h09', startHour: 9, endHour: 12, label: '09:00', fullLabel: '09:00 – 12:00' },
      { key: 'h12', startHour: 12, endHour: 15, label: '12:00', fullLabel: '12:00 – 15:00' },
      { key: 'h15', startHour: 15, endHour: 18, label: '15:00', fullLabel: '15:00 – 18:00' },
      { key: 'h18', startHour: 18, endHour: 21, label: '18:00', fullLabel: '18:00 – 21:00' },
      { key: 'h21', startHour: 21, endHour: 24, label: '21:00', fullLabel: '21:00 – 24:00' },
    ]

    return slots.map((slot) => {
      let value = 0
      let profit = 0
      let orders = 0
      for (const tx of paid) {
        const dt = new Date(tx.createdAt)
        const h = dt.getHours()
        if (h >= slot.startHour && h < slot.endHour) {
          value += Number(tx.total) || 0
          profit += Number(tx.profit) || 0
          orders += 1
        }
      }
      return {
        key: slot.key,
        label: slot.label,
        fullLabel: slot.fullLabel,
        showLabel: true,
        value,
        profit,
        orders,
      }
    })
  }

  const points = []
  for (let i = days - 1; i >= 0; i -= 1) {
    const dayStart = new Date(startOfDay)
    dayStart.setDate(startOfDay.getDate() - i)
    const dayEnd = new Date(dayStart)
    dayEnd.setDate(dayStart.getDate() + 1)

    let value = 0
    let profit = 0
    let orders = 0
    for (const tx of paid) {
      const dt = new Date(tx.createdAt)
      if (dt >= dayStart && dt < dayEnd) {
        value += Number(tx.total) || 0
        profit += Number(tx.profit) || 0
        orders += 1
      }
    }

    const dayIndexFromStart = days - 1 - i
    const shortLabel = formatShortDate(dayStart, language)
    const showLabel =
      days <= 10 || dayIndexFromStart === 0 || dayIndexFromStart === days - 1 || dayIndexFromStart % 5 === 0

    points.push({
      key: `${dayStart.getFullYear()}-${dayStart.getMonth() + 1}-${dayStart.getDate()}`,
      label: shortLabel,
      fullLabel: shortLabel,
      showLabel,
      value,
      profit,
      orders,
    })
  }

  return points
}

export function buildTopProducts(transactions, range, now = new Date(), limit = 3) {
  const paid = filterTransactionsByRange(transactions, range, now).filter((tx) => tx.status === 'paid')
  const map = new Map()

  for (const tx of paid) {
    for (const item of tx.items || []) {
      const key = item.productId || item.name
      const prev = map.get(key) || {
        id: key,
        name: item.name,
        image: item.image || '',
        count: 0,
        revenue: 0,
      }
      const qty = Number(item.quantity) || 0
      prev.count += qty
      prev.revenue += (Number(item.price) || 0) * qty
      if (!prev.image && item.image) prev.image = item.image
      map.set(key, prev)
    }
  }

  return Array.from(map.values())
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, limit)
}
