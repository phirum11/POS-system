import { DEFAULT_EXCHANGE_RATE } from '../config/constants'

export function formatKHR(amount) {
  const numeric = Number(amount)
  if (!Number.isFinite(numeric)) return '0 ៛'
  const rounded = Math.round(numeric)
  const sign = rounded < 0 ? '− ' : ''
  return `${sign}${Math.abs(rounded).toLocaleString('en-US')} ៛`
}

export function formatUSD(amountKHR, exchangeRate = DEFAULT_EXCHANGE_RATE) {
  const numeric = Number(amountKHR)
  const rate = Number(exchangeRate) || DEFAULT_EXCHANGE_RATE
  if (!Number.isFinite(numeric) || rate <= 0) return '$0.00'
  const usd = numeric / rate
  const sign = usd < 0 ? '-' : ''
  return `${sign}$${Math.abs(usd).toFixed(2)}`
}

export function formatUSDDirect(amountUSD) {
  const numeric = Number(amountUSD)
  if (!Number.isFinite(numeric)) return '$0.00'
  const sign = numeric < 0 ? '-' : ''
  return `${sign}$${Math.abs(numeric).toFixed(2)}`
}

export function khrToUsd(amountKHR, exchangeRate = DEFAULT_EXCHANGE_RATE) {
  const numeric = Number(amountKHR)
  const rate = Number(exchangeRate) || DEFAULT_EXCHANGE_RATE
  if (!Number.isFinite(numeric) || rate <= 0) return 0
  return numeric / rate
}

export function usdToKhr(amountUSD, exchangeRate = DEFAULT_EXCHANGE_RATE) {
  const numeric = Number(amountUSD)
  const rate = Number(exchangeRate) || DEFAULT_EXCHANGE_RATE
  if (!Number.isFinite(numeric) || rate <= 0) return 0
  return Math.round(numeric * rate)
}
