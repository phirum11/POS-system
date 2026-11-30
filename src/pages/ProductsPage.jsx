import React, { useMemo, useState } from 'react'
import { Download, ListFilter, Plus, Upload } from 'lucide-react'
import Button from '../components/ui/Button'
import SearchInput from '../components/ui/SearchInput'
import Pagination from '../components/ui/Pagination'
import ExportDialog from '../components/shared/ExportDialog'
import {
  ProductFilterDialog,
  ProductFormDialog,
  ProductImportDialog,
  ProductTable,
} from '../features/products'
import { useApp } from '../store/contexts'

const ProductsPage = () => {
  const { products, addProduct, updateProduct, notify } = useApp()

  const [query, setQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [page, setPage] = useState(1)
  const [formOpen, setFormOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [filterOpen, setFilterOpen] = useState(false)
  const [importOpen, setImportOpen] = useState(false)
  const [exportOpen, setExportOpen] = useState(false)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return products.filter((p) => {
      if (categoryFilter !== 'all' && p.category !== categoryFilter) return false
      if (!q) return true
      return (
        p.name?.toLowerCase().includes(q) ||
        p.sku?.toLowerCase().includes(q) ||
        p.barcode?.toLowerCase().includes(q)
      )
    })
  }, [products, categoryFilter, query])

  const pageSize = 9
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize)

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[28px] sm:text-[32px] font-bold text-[var(--color-ink)]">ផលិតផល</h1>
          <p className="mt-1 text-sm text-[var(--color-muted)]">
            គ្រប់គ្រងបញ្ជីទំនិញ ប្រភេទ តម្លៃ វ៉ារ្យ៉ង់ និងបាកូដ
          </p>
        </div>

        <Button
          variant="primary"
          onClick={() => {
            setEditingProduct(null)
            setFormOpen(true)
          }}
        >
          <Plus className="h-4 w-4" strokeWidth={2} />
          <span>បន្ថែមផលិតផល</span>
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <SearchInput
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setPage(1)
          }}
          placeholder="ស្វែងរកឈ្មោះ លេខ SKU ឬបាកូដ"
        />
        <Button variant="outline" onClick={() => setFilterOpen(true)}>
          <ListFilter className="h-4 w-4" strokeWidth={1.8} />
          <span>ប្រភេទទាំងអស់</span>
        </Button>
        <Button variant="outline" onClick={() => setImportOpen(true)}>
          <Download className="h-4 w-4" strokeWidth={1.8} />
          <span>នាំចូល CSV</span>
        </Button>
        <Button variant="outline" onClick={() => setExportOpen(true)}>
          <Upload className="h-4 w-4" strokeWidth={1.8} />
          <span>នាំចេញ</span>
        </Button>
      </div>

      <ProductTable
        products={paginated}
        onEdit={(product) => {
          setEditingProduct(product)
          setFormOpen(true)
        }}
      />

      <Pagination
        page={page}
        totalPages={totalPages}
        totalItems={filtered.length}
        showingCount={paginated.length}
        onPageChange={setPage}
      />

      <ProductFormDialog
        key={editingProduct?.id || (formOpen ? 'new' : 'closed')}
        open={formOpen}
        onClose={() => {
          setFormOpen(false)
          setEditingProduct(null)
        }}
        initialProduct={editingProduct}
        onSubmit={(payload) => {
          if (editingProduct) {
            updateProduct(editingProduct.id, payload)
            notify('បានកែព័ត៌មានផលិតផល')
          } else {
            addProduct(payload)
            notify('បានបន្ថែមផលិតផលថ្មី')
          }
        }}
      />

      <ProductFilterDialog
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        initialCategory={categoryFilter}
        onApply={(cat) => {
          setCategoryFilter(cat)
          setPage(1)
        }}
      />

      <ProductImportDialog
        open={importOpen}
        onClose={() => setImportOpen(false)}
        onConfirm={() => {
          setImportOpen(false)
          notify('រួចរាល់សម្រាប់នាំចូល CSV')
        }}
      />

      <ExportDialog
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        title="នាំចេញផលិតផល"
        subtitle="ទាញយកបញ្ជីផលិតផលជាឯកសារ CSV"
        countLabel={`ផលិតផលសរុប ${filtered.length}`}
        onConfirm={() => {
          setExportOpen(false)
          notify('បាននាំចេញផលិតផលរួចរាល់')
        }}
      />
    </div>
  )
}

export default ProductsPage
