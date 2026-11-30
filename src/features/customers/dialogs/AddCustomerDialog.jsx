import React, { useState } from 'react'
import { Check, Phone, Star, User } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Input from '../../../components/ui/Input'
import Select from '../../../components/ui/Select'
import Button from '../../../components/ui/Button'

const AddCustomerDialog = ({ open, onClose, onAdd }) => {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [tier, setTier] = useState('basic')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim()) return
    onAdd?.({
      id: `cust-${Date.now()}`,
      name: name.trim(),
      phone: phone.trim(),
      tier,
      points: 0,
      totalSpent: 0,
      lastVisit: '',
    })
    setName('')
    setPhone('')
    setTier('basic')
    onClose?.()
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="បន្ថែមអតិថិជន"
      subtitle="បង្កើតគណនីសមាជិកសម្រាប់កត់ពិន្ទុ"
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            បោះបង់
          </Button>
          <Button type="submit" form="add-customer-form" variant="primary" className="flex-1">
            <Check className="h-4 w-4" strokeWidth={1.8} />
            <span>រក្សាទុកអតិថិជន</span>
          </Button>
        </>
      }
    >
      <form id="add-customer-form" onSubmit={handleSubmit} className="space-y-3">
        <Input
          label="ឈ្មោះអតិថិជន"
          icon={User}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="បញ្ចូលឈ្មោះ"
        />
        <Input
          label="លេខទូរស័ព្ទ"
          icon={Phone}
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="012 000 000"
        />
        <Select
          label="កម្រិតសមាជិក"
          icon={Star}
          value={tier}
          onChange={(e) => setTier(e.target.value)}
          options={[
            { value: 'basic', label: 'មូលដ្ឋាន' },
            { value: 'silver', label: 'ប្រាក់' },
            { value: 'gold', label: 'មាស' },
          ]}
        />
      </form>
    </Dialog>
  )
}

export default AddCustomerDialog
