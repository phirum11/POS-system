import React, { useState } from 'react'
import { Check, ListFilter } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Select from '../../../components/ui/Select'
import Button from '../../../components/ui/Button'
import { PRODUCT_CATEGORIES } from '../../../config/constants'
import { useI18n } from '../../../i18n'

const ProductFilterDialog = ({ open, onClose, initialCategory = 'all', onApply }) => {
  const { t } = useI18n()
  const [category, setCategory] = useState(initialCategory)

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={t('products.filterDialog.title')}
      subtitle={t('products.filterDialog.subtitle')}
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            {t('common.cancel')}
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
            <span>{t('common.apply')}</span>
          </Button>
        </>
      }
    >
      <Select
        label={t('products.filterDialog.label')}
        icon={ListFilter}
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        options={PRODUCT_CATEGORIES.map((c) => ({ value: c.id, label: t(c.labelKey) }))}
      />
    </Dialog>
  )
}

export default ProductFilterDialog
