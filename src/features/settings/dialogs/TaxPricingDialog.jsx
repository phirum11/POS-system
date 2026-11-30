import React, { useState } from 'react'
import { Banknote, Check, Tag, Users } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Input from '../../../components/ui/Input'
import Button from '../../../components/ui/Button'

const TaxPricingDialog = ({ open, onClose, initialValue, onSave }) => {
  const [taxMode, setTaxMode] = useState(initialValue?.taxMode || '')
  const [rounding, setRounding] = useState(initialValue?.rounding || '')
  const [discountPermission, setDiscountPermission] = useState(initialValue?.discountPermission || '')

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave?.({ taxMode: taxMode.trim(), rounding: rounding.trim(), discountPermission: discountPermission.trim() })
    onClose?.()
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="ពន្ធ និងតម្លៃ"
      subtitle="គ្រប់គ្រងពន្ធលើការលក់ និងការបង្គត់ជារៀល"
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            បោះបង់
          </Button>
          <Button type="submit" form="tax-pricing-form" variant="primary" className="flex-1">
            <Check className="h-4 w-4" strokeWidth={1.8} />
            <span>រក្សាទុក</span>
          </Button>
        </>
      }
    >
      <form id="tax-pricing-form" onSubmit={handleSubmit} className="space-y-3">
        <Input
          label="ពន្ធលើការលក់"
          icon={Tag}
          value={taxMode}
          onChange={(e) => setTaxMode(e.target.value)}
          placeholder="កំណត់តាមផលិតផល"
        />
        <Input
          label="ការបង្គត់"
          icon={Banknote}
          value={rounding}
          onChange={(e) => setRounding(e.target.value)}
          placeholder="គ្មានការបង្គត់"
        />
        <Input
          label="សិទ្ធិបញ្ចុះតម្លៃ"
          icon={Users}
          value={discountPermission}
          onChange={(e) => setDiscountPermission(e.target.value)}
          placeholder="ប្រធានវេន និងអ្នកគ្រប់គ្រង"
        />
      </form>
    </Dialog>
  )
}

export default TaxPricingDialog
