import React, { useMemo, useState } from 'react'
import { ChevronDown, ChevronUp, Download, ListFilter, Plus, Upload } from 'lucide-react'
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
import { PRODUCT_CATEGORIES } from '../config/constants'
import { useApp } from '../store/contexts'
import { useI18n } from '../i18n'
import { downloadCsv } from '../utils/exportCsv'

const ProductsPage = () => {
  const { products, addProduct, updateProduct, notify } = useApp()
  const { t } = useI18n()

  const [query, setQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(9)
  const [formOpen, setFormOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [filterOpen, setFilterOpen] = useState(false)
  const [importOpen, setImportOpen] = useState(false)
  const [exportOpen, setExportOpen] = useState(false)

  const activeCategoryLabel = useMemo(() => {
    if (categoryFilter === 'all') return t('products.allCategoriesBtn')
    const match = PRODUCT_CATEGORIES.find((cat) => cat.id === categoryFilter)
    return match ? t(match.labelKey) : t('products.allCategoriesBtn')
  }, [categoryFilter, t])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return products.filter((p) => {
      if (categoryFilter === 'favorites') {
        if (!p.isFavorite) return false
      } else if (categoryFilter !== 'all' && p.category !== categoryFilter) {
        return false
      }
      if (!q) return true
      return (
        p.name?.toLowerCase().includes(q) ||
        p.sku?.toLowerCase().includes(q) ||
        p.barcode?.toLowerCase().includes(q)
      )
    })
  }, [products, categoryFilter, query])

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const safePage = Math.min(page, totalPages)
  const paginated = filtered.slice((safePage - 1) * pageSize, safePage * pageSize)

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-[28px] sm:text-[32px] font-bold tracking-tight text-[var(--color-ink)]">
            {t('products.title')}
          </h1>
          <p className="mt-1 text-sm text-[var(--color-muted)]">{t('products.subtitle')}</p>
        </div>

        <Button
          variant="primary"
          onClick={() => {
            setEditingProduct(null)
            setFormOpen(true)
          }}
        >
          <Plus className="h-4 w-4" strokeWidth={2} />
          <span>{t('products.addProduct')}</span>
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-2.5 rounded-[6px] border border-[var(--color-border)] bg-[var(--color-white)] p-3">
        <SearchInput
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setPage(1)
          }}
          placeholder={t('products.searchPlaceholder')}
          className="min-w-[220px]"
        />
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Button
              variant={categoryFilter !== 'all' ? 'primary' : 'outline'}
              aria-haspopup="listbox"
              aria-expanded={filterOpen}
              aria-controls="product-category-options"
              onClick={() => setFilterOpen((prev) => !prev)}
            >
              <ListFilter className="h-4 w-4" strokeWidth={1.8} />
              <span>{activeCategoryLabel}</span>
              {filterOpen ? (
                <ChevronUp className="h-4 w-4" strokeWidth={1.8} />
              ) : (
                <ChevronDown className="h-4 w-4" strokeWidth={1.8} />
              )}
            </Button>
            <ProductFilterDialog
              key={filterOpen ? categoryFilter : 'closed'}
              open={filterOpen}
              onClose={() => setFilterOpen(false)}
              initialCategory={categoryFilter}
              onApply={(cat) => {
                setCategoryFilter(cat)
                setPage(1)
              }}
            />
          </div>
          <Button variant="outline" onClick={() => setImportOpen(true)}>
            <Download className="h-4 w-4" strokeWidth={1.8} />
            <span>{t('products.importCsvBtn')}</span>
          </Button>
          <Button variant="outline" onClick={() => setExportOpen(true)}>
            <Upload className="h-4 w-4" strokeWidth={1.8} />
            <span>{t('common.export')}</span>
          </Button>
        </div>
      </div>

      <ProductTable
        products={paginated}
        onEdit={(product) => {
          setEditingProduct(product)
          setFormOpen(true)
        }}
        onUpdateImage={(product, nextImage) => {
          updateProduct(product.id, { image: nextImage })
          notify(t('products.imageUpdatedToast'))
        }}
        onImageError={(message) => notify(message, 'error')}
      />

      <Pagination
        page={safePage}
        totalPages={totalPages}
        totalItems={filtered.length}
        showingCount={paginated.length}
        onPageChange={setPage}
        pageSize={pageSize}
        pageSizeOptions={[9, 18, 36]}
        onPageSizeChange={(nextSize) => {
          setPageSize(nextSize)
          setPage(1)
        }}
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
            notify(t('products.updatedToast'))
          } else {
            addProduct(payload)
            notify(t('products.addedToast'))
          }
        }}
      />

      <ProductImportDialog
        open={importOpen}
        onClose={() => setImportOpen(false)}
        onConfirm={(importedRows) => {
          if (Array.isArray(importedRows) && importedRows.length > 0) {
            importedRows.forEach((item) => addProduct(item))
            notify(t('products.importDialog.importedToast', { count: importedRows.length }))
            setPage(1)
          }
          setImportOpen(false)
        }}
      />

      <ExportDialog
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        title={t('products.exportTitle')}
        subtitle={t('products.exportSubtitle')}
        countLabel={t('products.exportCount', { count: filtered.length })}
        onConfirm={() => {
          downloadCsv(
            'khmer-pos-products.csv',
            ['Name', 'SKU', 'Category', 'Price (KHR)', 'Cost (KHR)', 'Stock', 'Unit'],
            filtered.map((item) => [
              item.name,
              item.sku,
              item.category,
              item.price,
              item.cost ?? 0,
              item.stock,
              item.unit,
            ]),
          )
          setExportOpen(false)
          notify(t('products.exportedToast'))
        }}
      />
    </div>
  )
}

export default ProductsPage
