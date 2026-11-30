import React, { useState } from 'react'
import { Check, ListFilter } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Select from '../../../components/ui/Select'
import Button from '../../../components/ui/Button'
import { PRODUCT_CATEGORIES } from '../../../config/constants'

const ProductFilterDialog = ({ open, onClose, initialCategory = 'all', onApply }) => {
  const [category, setCategory] = useState(initialCategory)

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="តម្រងផលិតផល"
      subtitle="ជ្រើសប្រភេទទំនិញសម្រាប់បង្ហាញ"
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            បោះបង់
          </Button>
          <Button
            variant="primary"
            onClick={() => {
              onApply?.(category)
              onClose?.()
            }}
            className="flex-1"
          >
            <Check className="h-4 w-4" strokeWidth={1.8} />
            <span>អនុវត្ត</span>
          </Button>
        </>
      }
    >
      <Select
        label="ប្រភេទផលិតផល"
        icon={ListFilter}
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        options={PRODUCT_CATEGORIES.map((c) => ({ value: c.id, label: c.label }))}
      />
    </Dialog>
  )
}

export default ProductFilterDialog
