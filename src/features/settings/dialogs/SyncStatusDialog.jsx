import React from 'react'
import { Check, Clock, RefreshCw } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Input from '../../../components/ui/Input'
import Button from '../../../components/ui/Button'

const SyncStatusDialog = ({ open, onClose, sync }) => {
  const isConnected = sync?.status === 'connected'

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="ការធ្វើសមកាលកម្ម"
      subtitle="ការលក់ជាសាច់ប្រាក់បន្តបានពេលគ្មានអ៊ីនធឺណិត"
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            បោះបង់
          </Button>
          <Button variant="primary" onClick={onClose} className="flex-1">
            <Check className="h-4 w-4" strokeWidth={1.8} />
            <span>បិទ</span>
          </Button>
        </>
      }
    >
      <Input
        label="ស្ថានភាព"
        icon={RefreshCw}
        readOnly
        value={isConnected ? 'បានភ្ជាប់ · ទិន្នន័យទាន់សម័យ' : 'ក្រៅបណ្តាញ'}
      />
      <Input
        label="ប្រតិបត្តិការរង់ចាំ"
        icon={Clock}
        readOnly
        value={`${sync?.pendingCount ?? 0} ប្រតិបត្តិការ`}
      />
    </Dialog>
  )
}

export default SyncStatusDialog
