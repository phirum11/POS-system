export const DEFAULT_REPORT_RANGE = '7d'

export const REPORT_RANGES = {
  today: { labelKey: 'reportRanges.today', label: 'ថ្ងៃនេះ', days: 1 },
  '7d': { labelKey: 'reportRanges.7d', label: '៧ ថ្ងៃចុងក្រោយ', days: 7 },
  '30d': { labelKey: 'reportRanges.30d', label: '៣០ ថ្ងៃចុងក្រោយ', days: 30 },
}

export function filterTransactionsByRange(transactions, range, now = new Date()) {
  const { days } = REPORT_RANGES[range]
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
