import React from 'react'
import { PRODUCT_CATEGORIES } from '../../../config/constants'
import Tabs from '../../../components/ui/Tabs'
import { useI18n } from '../../../i18n'

const CategoryTabs = ({ activeCategory, onChange }) => {
  const { t } = useI18n()
  const items = PRODUCT_CATEGORIES.map((cat) => ({
    ...cat,
    label: t(cat.labelKey),
  }))

  return <Tabs items={items} activeKey={activeCategory} onChange={onChange} />
}

export default CategoryTabs
