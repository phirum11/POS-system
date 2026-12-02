import React, { useMemo, useRef, useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import { Clock } from 'lucide-react'
import Button from '../components/ui/Button'
import Pagination from '../components/ui/Pagination'
import ShortcutFooter from '../layouts/components/ShortcutFooter'
import {
  BarcodeScanDialog,
  CartPanel,
  CategoryTabs,
  ClearCartDialog,
  DiscountDialog,
  MobileCartDrawer,
  OrderNoteDialog,
  ProductGrid,
  ProductOptionsDialog,
  RegisterToolbar,
  WeightSaleDialog,
} from '../features/register'
import { ResumeHeldOrderDialog } from '../features/transactions'
import { useApp, useCart } from '../store/contexts'
import { useI18n } from '../i18n'
import { useDebounce } from '../hooks/useDebounce'
import { useKeyboardShortcuts } from '../hooks/useKeyboardShortcuts'
import { PATHS } from '../router/paths'

const RegisterPage = () => {
  const navigate = useNavigate()
  const searchRef = useRef(null)
  const { products, notify } = useApp()
  const { t } = useI18n()
  const {
    items,
    discount,
    setDiscount,
    orderNote,
    setOrderNote,
    heldOrders,
    addItem,
    clearCart,
    holdCurrentOrder,
    resumeHeldOrder,
  } = useCart()

  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(12)
  const [mobileCartOpen, setMobileCartOpen] = useState(false)

  // Dialog states
  const [barcodeOpen, setBarcodeOpen] = useState(false)
  const [weightOpen, setWeightOpen] = useState(false)
  const [discountOpen, setDiscountOpen] = useState(false)
  const [noteOpen, setNoteOpen] = useState(false)
  const [clearOpen, setClearOpen] = useState(false)
  const [heldOpen, setHeldOpen] = useState(false)
  const [optionProduct, setOptionProduct] = useState(null)

  const debouncedQuery = useDebounce(searchQuery, 200)

  const filteredProducts = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase()
    return products.filter((p) => {
      const catOk =
        activeCategory === 'all' ||
        (activeCategory === 'favorites' ? Boolean(p.isFavorite) : p.category === activeCategory)
      if (!catOk) return false
      if (!q) return true
      return (
        p.name?.toLowerCase().includes(q) ||
        p.sku?.toLowerCase().includes(q) ||
        p.barcode?.toLowerCase().includes(q)
      )
    })
  }, [products, activeCategory, debouncedQuery])

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / pageSize))
  const safePage = Math.min(page, totalPages)
  const pagedProducts = filteredProducts.slice((safePage - 1) * pageSize, safePage * pageSize)

  const handleCheckout = () => {
    if (items.length === 0) return
    setMobileCartOpen(false)
    navigate(PATHS.CHECKOUT)
  }

  const handleHold = () => {
    const held = holdCurrentOrder()
    if (held) notify(t('register.heldSavedToast'))
  }

  useKeyboardShortcuts({
    F2: () => setBarcodeOpen(true),
    F4: () => searchRef.current?.focus(),
    Enter: () => {
      if (items.length > 0) handleCheckout()
    },
  })

  return (
    <div className="flex flex-col lg:flex-row gap-5 min-h-[calc(100vh-110px)]">
      {/* Left catalog pane */}
      <div className="flex flex-1 flex-col min-w-0">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-[28px] sm:text-[32px] font-bold text-[var(--color-ink)] leading-tight">
              {t('register.title')}
            </h1>
            <p className="mt-1 text-sm text-[var(--color-muted)]">{t('register.subtitle')}</p>
          </div>

          <Button variant="outline" onClick={() => setHeldOpen(true)}>
            <Clock className="h-4 w-4" strokeWidth={1.8} />
            <span>{t('register.heldOrders')}</span>
          </Button>
        </div>

        <div className="mt-4 space-y-3">
          <RegisterToolbar
            searchRef={searchRef}
            searchQuery={searchQuery}
            onSearchChange={(val) => {
              setSearchQuery(val)
              setPage(1)
            }}
            onOpenBarcode={() => setBarcodeOpen(true)}
            onOpenWeight={() => setWeightOpen(true)}
          />

          <CategoryTabs
            activeCategory={activeCategory}
            onChange={(cat) => {
              setActiveCategory(cat)
              setPage(1)
            }}
          />
        </div>

        <div className="mt-5 mb-3 flex items-center justify-between">
          <h2 className="text-lg font-bold text-[var(--color-ink)]">{t('register.itemsTitle')}</h2>
          <span className="text-xs text-[var(--color-muted)]">
            {t('common.itemsCount', { count: filteredProducts.length })}
          </span>
        </div>

        <div className="flex-1">
          <ProductGrid
            products={pagedProducts}
            onAddProduct={(p) => addItem(p)}
            onOpenOptions={(p) => setOptionProduct(p)}
          />
          {filteredProducts.length > 0 ? (
            <Pagination
              page={safePage}
              totalPages={totalPages}
              totalItems={filteredProducts.length}
              showingCount={pagedProducts.length}
              onPageChange={setPage}
              pageSize={pageSize}
              pageSizeOptions={[12, 24, 48]}
              onPageSizeChange={(nextSize) => {
                setPageSize(nextSize)
                setPage(1)
              }}
            />
          ) : null}
        </div>

        <ShortcutFooter />
      </div>

      {/* Desktop & Tablet right cart column */}
      <div className="hidden md:block md:sticky md:top-[82px] md:self-start md:h-[calc(100vh-106px)] md:w-[320px] xl:w-[360px] shrink-0">
        <CartPanel
          onSelectCustomer={() => navigate(PATHS.SELECT_CUSTOMER)}
          onOpenDiscount={() => setDiscountOpen(true)}
          onOpenNote={() => setNoteOpen(true)}
          onOpenClearCart={() => setClearOpen(true)}
          onHoldOrder={handleHold}
          onCheckout={handleCheckout}
        />
      </div>

      {/* Mobile cart drawer */}
      <MobileCartDrawer
        open={mobileCartOpen}
        onOpen={() => setMobileCartOpen(true)}
        onClose={() => setMobileCartOpen(false)}
        onCheckout={handleCheckout}
      />

      {/* Dialogs */}
      <BarcodeScanDialog
        open={barcodeOpen}
        onClose={() => setBarcodeOpen(false)}
        products={products}
        onAddProduct={(p) => addItem(p)}
      />
      <WeightSaleDialog
        open={weightOpen}
        onClose={() => setWeightOpen(false)}
        onAddWeighted={(item) => addItem(item, item.options)}
      />
      <DiscountDialog
        open={discountOpen}
        onClose={() => setDiscountOpen(false)}
        initialDiscount={discount}
        onSave={setDiscount}
      />
      <OrderNoteDialog
        open={noteOpen}
        onClose={() => setNoteOpen(false)}
        initialNote={orderNote}
        onSave={setOrderNote}
      />
      <ClearCartDialog
        open={clearOpen}
        onClose={() => setClearOpen(false)}
        onConfirm={() => {
          clearCart()
          setClearOpen(false)
        }}
      />
      <ProductOptionsDialog
        open={Boolean(optionProduct)}
        onClose={() => setOptionProduct(null)}
        product={optionProduct}
        onAdd={(prod, opts) => addItem(prod, opts)}
      />
      <ResumeHeldOrderDialog
        open={heldOpen}
        onClose={() => setHeldOpen(false)}
        heldOrders={heldOrders}
        onResume={(id) => {
          resumeHeldOrder(id)
          setHeldOpen(false)
        }}
      />
      <Outlet />
    </div>
  )
}

export default RegisterPage
