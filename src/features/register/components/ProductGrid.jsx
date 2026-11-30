import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Package, Plus } from 'lucide-react'
import ProductCard from './ProductCard'
import Button from '../../../components/ui/Button'
import { PATHS } from '../../../router/paths'

const ProductGrid = ({ products = [], onAddProduct, onOpenOptions }) => {
  const navigate = useNavigate()

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-[16px] border border-dashed border-[var(--color-border)] bg-[var(--color-white)] py-16 px-4 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-[var(--color-mint)] text-[var(--color-brand)]">
          <Package className="h-6 w-6" strokeWidth={1.8} />
        </span>
        <h4 className="mt-3 text-base font-bold text-[var(--color-ink)]">មិនទាន់មានទំនិញ</h4>
        <p className="mt-1 text-xs text-[var(--color-muted)]">
          សូមបន្ថែមផលិតផល ឬភ្ជាប់ទិន្នន័យពី backend ដើម្បីចាប់ផ្តើមលក់
        </p>
        <Button variant="primary" size="sm" onClick={() => navigate(PATHS.PRODUCTS)} className="mt-4">
          <Plus className="h-4 w-4" />
          <span>ទៅគ្រប់គ្រងផលិតផល</span>
        </Button>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3.5">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAdd={onAddProduct}
          onSelectOptions={onOpenOptions}
        />
      ))}
    </div>
  )
}

export default ProductGrid
