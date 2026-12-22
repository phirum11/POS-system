import React from 'react'
import { useCurrency } from '../../hooks/useCurrency'
import { combineClassNames } from '../../utils/combineClassNames'

const CurrencyText = ({ amountKHR = 0, showUSD = false, className, usdClassName }) => {
  const { formatKHR, formatUSD } = useCurrency()

  return (
    <span className={combineClassNames('inline-flex flex-col items-end', className)}>
      <span>{formatKHR(amountKHR)}</span>
      {showUSD ? (
        <span className={combineClassNames('text-xs font-normal text-[var(--color-muted)]', usdClassName)}>
          {formatUSD(amountKHR)}
        </span>
      ) : null}
    </span>
  )
}

export default CurrencyText
