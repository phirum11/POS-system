import React, { useState } from 'react'
import { FileText, Package, Plus } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Input from '../../../components/ui/Input'
import Button from '../../../components/ui/Button'
import Tabs from '../../../components/ui/Tabs'
import { useCurrency } from '../../../hooks/useCurrency'

const SWEETNESS_LEVELS = [
  { id: '0%', label: '0%' },
  { id: '50%', label: '50%' },
  { id: '100%', label: '100%' },
]

const ICE_LEVELS = [
  { id: 'normal', label: 'ធម្មតា' },
  { id: 'less', label: 'តិច' },
]

const ProductOptionsDialog = ({ open, onClose, product, onAdd }) => {
  const { formatKHR } = useCurrency()
  const [sweetness, setSweetness] = useState('50%')
  const [ice, setIce] = useState('normal')
  const [note, setNote] = useState('')

  if (!product) return null

  const handleConfirm = () => {
    onAdd?.(product, { sweetness, ice, note: note.trim(), quantity: 1 })
    setNote('')
    onClose?.()
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={product.name}
      subtitle="កែសម្រួលភេសជ្ជៈតាមការស្នើរបស់អតិថិជន"
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            បោះបង់
          </Button>
          <Button variant="primary" onClick={handleConfirm} className="flex-1">
            <Plus className="h-4 w-4" strokeWidth={1.8} />
            <span>បន្ថែម · {formatKHR(product.price)}</span>
          </Button>
        </>
      }
    >
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="h-32 w-full sm:w-44 shrink-0 overflow-hidden rounded-[14px] bg-[var(--color-subtle)] flex items-center justify-center">
          {product.image ? (
            <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
          ) : (
            <Package className="h-8 w-8 text-[var(--color-quiet)]" />
          )}
        </div>

        <div className="flex-1 space-y-3">
          <div>
            <p className="mb-1.5 text-xs font-medium text-[var(--color-muted)]">កម្រិតផ្អែម</p>
            <Tabs items={SWEETNESS_LEVELS} activeKey={sweetness} onChange={setSweetness} variant="soft" />
          </div>
          <div>
            <p className="mb-1.5 text-xs font-medium text-[var(--color-muted)]">ទឹកកក</p>
            <Tabs items={ICE_LEVELS} activeKey={ice} onChange={setIce} variant="soft" />
          </div>
        </div>
      </div>

      <Input
        label="ចំណាំបន្ថែម"
        icon={FileText}
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="ឧ. ទឹកដោះគោអូត"
      />
    </Dialog>
  )
}

export default ProductOptionsDialog
