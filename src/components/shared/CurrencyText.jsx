import React from 'react'
import { useCurrency } from '../../hooks/useCurrency'
import { cn } from '../../utils/cn'

const CurrencyText = ({ amountKHR = 0, showUSD = false, className, usdClassName }) => {
  const { formatKHR, formatUSD } = useCurrency()

  return (
    <span className={cn('inline-flex flex-col items-end', className)}>
      <span>{formatKHR(amountKHR)}</span>
      {showUSD ? (
        <span className={cn('text-xs font-normal text-[var(--color-muted)]', usdClassName)}>
          {formatUSD(amountKHR)}
        </span>
      ) : null}
    </span>
  )
}

export default CurrencyText
