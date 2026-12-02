import React, { useState } from 'react'
import { Check, Phone, Star, User } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Input from '../../../components/ui/Input'
import Select from '../../../components/ui/Select'
import Button from '../../../components/ui/Button'
import { useI18n } from '../../../i18n'

const AddCustomerDialog = ({ open, onClose, onAdd }) => {
  const { t } = useI18n()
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
      title={t('customers.addDialog.title')}
      subtitle={t('customers.addDialog.subtitle')}
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            {t('common.cancel')}
          </Button>
          <Button type="submit" form="add-customer-form" variant="primary" className="flex-1">
            <Check className="h-4 w-4" strokeWidth={1.8} />
            <span>{t('customers.addDialog.saveBtn')}</span>
          </Button>
        </>
      }
    >
      <form id="add-customer-form" onSubmit={handleSubmit} className="space-y-3">
        <Input
          label={t('customers.addDialog.nameLabel')}
          icon={User}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={t('customers.addDialog.namePlaceholder')}
        />
        <Input
          label={t('customers.addDialog.phoneLabel')}
          icon={Phone}
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="012 000 000"
        />
        <Select
          label={t('customers.addDialog.tierLabel')}
          icon={Star}
          value={tier}
          onChange={(e) => setTier(e.target.value)}
          options={[
            { value: 'basic', label: t('customers.tiers.basic') },
            { value: 'silver', label: t('customers.tiers.silver') },
            { value: 'gold', label: t('customers.tiers.gold') },
          ]}
        />
      </form>
    </Dialog>
  )
}

export default AddCustomerDialog
