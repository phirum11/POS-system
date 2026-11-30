import React from 'react'
import { ChartColumn, ReceiptText, ShoppingBag, Wallet } from 'lucide-react'
import Card from '../../../components/ui/Card'
import { useCurrency } from '../../../hooks/useCurrency'

const KpiGrid = ({ netSales = 0, receiptCount = 0, averageOrder = 0, grossProfit = 0 }) => {
  const { formatKHR } = useCurrency()

  const cards = [
    {
      key: 'netSales',
      label: 'កំណើននៃការលក់',
      value: formatKHR(netSales),
      sub: 'ផ្អែកលើវិក្កយបត្របានបង់',
      icon: ChartColumn,
      dark: true,
    },
    {
      key: 'receipts',
      label: 'វិក្កយបត្រ',
      value: String(receiptCount),
      sub: 'វិក្កយបត្រសរុប',
      icon: ReceiptText,
      dark: false,
    },
    {
      key: 'average',
      label: 'គិតជាមធ្យមក្នុងមួយវិក្កយបត្រ',
      value: formatKHR(averageOrder),
      sub: 'តម្លៃជាមធ្យម',
      icon: ShoppingBag,
      dark: false,
    },
    {
      key: 'profit',
      label: 'ប្រាក់ចំណេញ',
      value: formatKHR(grossProfit),
      sub: 'អត្រាចំណេញ ',
      icon: Wallet,
      dark: false,
    },
  ]

  return (
    <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
      {cards.map((card) => {
        const Icon = card.icon
        return (
          <Card key={card.key} dark={card.dark} className="p-5 flex flex-col justify-between gap-3">
            <div className="flex items-start justify-between gap-2">
              <span
                className={
                  card.dark
                    ? 'text-xs sm:text-sm text-[var(--color-dark-text)]'
                    : 'text-xs sm:text-sm text-[var(--color-muted)]'
                }
              >
                {card.label}
              </span>
              <span
                className={
                  card.dark
                    ? 'flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[var(--color-dark-hover)] text-[var(--color-lime)]'
                    : 'flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[var(--color-mint)] text-[var(--color-brand)]'
                }
              >
                <Icon className="h-4 w-4" strokeWidth={1.8} />
              </span>
            </div>

            <div>
              <p className="text-2xl sm:text-[28px] font-bold leading-tight tracking-tight">{card.value}</p>
              <p
                className={
                  card.dark
                    ? 'mt-1.5 text-xs text-[var(--color-lime)]'
                    : 'mt-1.5 text-xs text-[var(--color-brand)]'
                }
              >
                {card.sub}
              </p>
            </div>
          </Card>
        )
      })}
    </div>
  )
}

export default KpiGrid
