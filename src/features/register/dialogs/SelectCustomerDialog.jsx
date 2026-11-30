import React, { useMemo, useState } from 'react'
import { Check } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import SearchInput from '../../../components/ui/SearchInput'
import Button from '../../../components/ui/Button'
import { cn } from '../../../utils/cn'

const SelectCustomerDialog = ({ open, onClose, customers = [], selectedCustomer, onSelect }) => {
  const [query, setQuery] = useState('')
  const [picked, setPicked] = useState(selectedCustomer || null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return customers
    return customers.filter(
      (c) => c.name?.toLowerCase().includes(q) || c.phone?.toLowerCase().includes(q),
    )
  }, [customers, query])

  const handleConfirm = () => {
    onSelect?.(picked)
    onClose?.()
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="ជ្រើសអតិថិជន"
      subtitle="ភ្ជាប់អតិថិជនដើម្បីកត់ពិន្ទុសមាជិក"
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            បោះបង់
          </Button>
          <Button variant="primary" onClick={handleConfirm} disabled={!picked} className="flex-1">
            <Check className="h-4 w-4" strokeWidth={1.8} />
            <span>{picked ? `ជ្រើស ${picked.name}` : 'ជ្រើសអតិថិជន'}</span>
          </Button>
        </>
      }
    >
      <SearchInput
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="ស្វែងរកតាមឈ្មោះ ឬលេខទូរស័ព្ទ"
      />

      <div className="divide-y divide-[var(--color-border)] max-h-60 overflow-y-auto">
        {filtered.length === 0 ? (
          <p className="py-8 text-center text-sm text-[var(--color-muted)]">
            មិនទាន់មានទិន្នន័យអតិថិជនទេ
          </p>
        ) : (
          filtered.map((customer) => {
            const isSelected = picked?.id === customer.id
            return (
              <button
                key={customer.id}
                type="button"
                onClick={() => setPicked(customer)}
                className={cn(
                  'w-full flex items-center justify-between px-3 py-3 text-left text-sm transition-colors cursor-pointer rounded-[10px]',
                  isSelected ? 'bg-[var(--color-mint)]' : 'hover:bg-[var(--color-subtle)]',
                )}
              >
                <span className="font-medium text-[var(--color-ink)]">{customer.name}</span>
                <span className="text-xs font-medium text-[var(--color-brand)]">
                  {customer.points ?? 0} ពិន្ទុ
                </span>
              </button>
            )
          })
        )}
      </div>
    </Dialog>
  )
}

export default SelectCustomerDialog
