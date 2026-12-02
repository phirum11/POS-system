import React, { useState } from 'react'
import { Check, ListFilter } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Select from '../../../components/ui/Select'
import Button from '../../../components/ui/Button'
import { useI18n } from '../../../i18n'

const MembershipTiersDialog = ({ open, onClose, initialTier = 'all', onApply }) => {
  const { t } = useI18n()
  const [tier, setTier] = useState(initialTier)

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={t('customers.tiersDialog.title')}
      subtitle={t('customers.tiersDialog.subtitle')}
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            {t('common.cancel')}
          </Button>
          <Button
            variant="primary"
            onClick={() => {
              onApply?.(tier)
              onClose?.()
            }}
            className="flex-1"
          >
            <Check className="h-4 w-4" strokeWidth={1.8} />
            <span>{t('common.apply')}</span>
          </Button>
        </>
      }
    >
      <Select
        label={t('customers.tiersDialog.label')}
        icon={ListFilter}
        value={tier}
        onChange={(e) => setTier(e.target.value)}
        options={[
          { value: 'all', label: t('customers.tiers.all') },
          { value: 'gold', label: t('customers.tiers.gold') },
          { value: 'silver', label: t('customers.tiers.silver') },
          { value: 'basic', label: t('customers.tiers.basic') },
        ]}
      />
    </Dialog>
  )
}

export default MembershipTiersDialog
