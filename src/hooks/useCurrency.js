import { useCallback } from 'react'
import { useApp } from '../store/contexts'
import { formatKHR, formatUSD, khrToUsd, usdToKhr } from '../utils/formatCurrency'

export function useCurrency() {
  const { currency, exchangeRate } = useApp()

  const toKHR = useCallback((amountKHR) => formatKHR(amountKHR), [])
  const toUSD = useCallback((amountKHR) => formatUSD(amountKHR, exchangeRate), [exchangeRate])
  const convertKhrToUsd = useCallback((amountKHR) => khrToUsd(amountKHR, exchangeRate), [exchangeRate])
  const convertUsdToKhr = useCallback((amountUSD) => usdToKhr(amountUSD, exchangeRate), [exchangeRate])

  return {
    currency,
    exchangeRate,
    formatKHR: toKHR,
    formatUSD: toUSD,
    khrToUsd: convertKhrToUsd,
    usdToKhr: convertUsdToKhr,
  }
}
