import React from 'react'
import { ArrowLeftRight, Banknote, CreditCard, QrCode } from 'lucide-react'
import { cn } from '../../../utils/cn'

const METHODS = [
  { id: 'khqr', label: 'KHQR', icon: QrCode },
  { id: 'cash', label: 'សាច់ប្រាក់', icon: Banknote },
  { id: 'card', label: 'កាត', icon: CreditCard },
  { id: 'split', label: 'បង់រួម', icon: ArrowLeftRight },
]

const PaymentMethodTabs = ({ activeMethod, onChange }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {METHODS.map((method) => {
        const Icon = method.icon
        const isActive = method.id === activeMethod
        return (
          <button
            key={method.id}
            type="button"
            onClick={() => onChange?.(method.id)}
            className={cn(
              'flex h-12 items-center gap-2.5 rounded-[12px] border px-4 text-sm font-medium transition-colors cursor-pointer',
              isActive
                ? 'bg-[var(--color-brand)] border-transparent text-white'
                : 'bg-[var(--color-white)] border-[var(--color-border)] text-[var(--color-ink)] hover:bg-[var(--color-subtle)]',
            )}
          >
            <Icon className="h-4 w-4 shrink-0" strokeWidth={1.8} />
            <span>{method.label}</span>
          </button>
        )
      })}
    </div>
  )
}

export default PaymentMethodTabs
