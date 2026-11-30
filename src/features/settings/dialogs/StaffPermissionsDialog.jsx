import React, { useState } from 'react'
import { Check, Settings, User, Wallet } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Input from '../../../components/ui/Input'
import Button from '../../../components/ui/Button'

const StaffPermissionsDialog = ({ open, onClose, initialValue, onSave }) => {
  const [cashierRole, setCashierRole] = useState(initialValue?.cashierRole || '')
  const [supervisorRole, setSupervisorRole] = useState(initialValue?.supervisorRole || '')
  const [managerRole, setManagerRole] = useState(initialValue?.managerRole || '')

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave?.({
      cashierRole: cashierRole.trim(),
      supervisorRole: supervisorRole.trim(),
      managerRole: managerRole.trim(),
    })
    onClose?.()
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="ក្រុមការងារ និងសិទ្ធិ"
      subtitle="កំណត់សិទ្ធិតាមតួនាទី"
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            បោះបង់
          </Button>
          <Button type="submit" form="staff-roles-form" variant="primary" className="flex-1">
            <Check className="h-4 w-4" strokeWidth={1.8} />
            <span>រក្សាទុក</span>
          </Button>
        </>
      }
    >
      <form id="staff-roles-form" onSubmit={handleSubmit} className="space-y-3">
        <Input
          label="អ្នកគិតលុយ"
          icon={User}
          value={cashierRole}
          onChange={(e) => setCashierRole(e.target.value)}
          placeholder="លក់ ទទួលប្រាក់ និងបោះពុម្ព"
        />
        <Input
          label="ប្រធានវេន"
          icon={Wallet}
          value={supervisorRole}
          onChange={(e) => setSupervisorRole(e.target.value)}
          placeholder="បញ្ចុះតម្លៃ ពិនិត្យថតលុយ និងសងប្រាក់"
        />
        <Input
          label="អ្នកគ្រប់គ្រង"
          icon={Settings}
          value={managerRole}
          onChange={(e) => setManagerRole(e.target.value)}
          placeholder="គ្រប់គ្រងស្តុក របាយការណ៍ និងការកំណត់"
        />
      </form>
    </Dialog>
  )
}

export default StaffPermissionsDialog
