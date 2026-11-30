import React from 'react'
import { PRODUCT_CATEGORIES } from '../../../config/constants'
import Tabs from '../../../components/ui/Tabs'

const CategoryTabs = ({ activeCategory, onChange }) => {
  return <Tabs items={PRODUCT_CATEGORIES} activeKey={activeCategory} onChange={onChange} />
}

export default CategoryTabs
