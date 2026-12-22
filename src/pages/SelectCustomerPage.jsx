import React, { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Check, UserRoundSearch } from 'lucide-react'
import Button from '../components/ui/Button'
import SearchInput from '../components/ui/SearchInput'
import Pagination from '../components/ui/Pagination'
import { useApp, useCart } from '../store/contexts'
import { useI18n } from '../i18n'
import { PATHS } from '../router/paths'
import { combineClassNames } from '../utils/combineClassNames'

const SelectCustomerPage = () => {
  const navigate = useNavigate()
  const { customers } = useApp()
  const { t } = useI18n()
  const [searchCustomer, setSearchCustomer] = useState('')
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(8)
  const { customer, setCustomer } = useCart()
  const [picked, setPicked] = useState(customer)

  const filteredCustomers = useMemo(() => {
    const query = searchCustomer.trim().toLowerCase()
    if (!query) return customers

    return customers.filter(
      (entry) =>
        entry.name?.toLowerCase().includes(query) ||
        entry.phone?.toLowerCase().includes(query),
    )
  }, [customers, searchCustomer])

  const goBack = () => navigate(PATHS.REGISTER)

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') navigate(PATHS.REGISTER)
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [navigate])

  const totalPages = Math.max(1, Math.ceil(filteredCustomers.length / pageSize))
  const safePage = Math.min(page, totalPages)
  const pagedCustomers = filteredCustomers.slice((safePage - 1) * pageSize, safePage * pageSize)

  const handleSearchChange = (event) => {
    setSearchCustomer(event.target.value)
    setPage(1)
  }

  const handleConfirm = () => {
    if (!picked) return
    setCustomer(picked)
    goBack()
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/25 p-3 sm:p-6"
      onClick={goBack}
    >
      <section
        className="flex h-[min(560px,calc(100vh-1.5rem))] w-full max-w-5xl flex-col overflow-hidden rounded-[6px] border border-[var(--color-border)] bg-[var(--color-white)]  sm:h-[min(560px,calc(100vh-3rem))]"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="flex shrink-0 items-center gap-3 border-b border-[var(--color-border)] px-4 py-4 sm:px-6">
          <button
            type="button"
            onClick={goBack}
            aria-label={t('common.back')}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] border border-[var(--color-border)] bg-[var(--color-white)] text-[var(--color-ink)] hover:bg-[var(--color-subtle)] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.8} />
          </button>
          <div className="min-w-0">
            <h1 className="text-xl sm:text-2xl font-bold text-[var(--color-ink)]">
              {t('register.selectCustomerPage.title')}
            </h1>
            <p className="mt-1 text-sm text-[var(--color-muted)]">
              {t('register.selectCustomerPage.subtitle')}
            </p>
          </div>
        </header>

        <div className="flex min-h-0 flex-1 flex-col p-4 sm:p-6">
          <SearchInput
            className="flex-none"
            icon={UserRoundSearch}
            value={searchCustomer}
            onChange={handleSearchChange}
            placeholder={t('register.selectCustomerPage.searchPlaceholder')}
          />
          <div className="mt-4 min-h-0 flex-1 overflow-y-auto divide-y divide-[var(--color-border)]">
            {filteredCustomers.length === 0 ? (
              <p className="py-12 text-center text-sm text-[var(--color-muted)]">
                {customers.length === 0
                  ? t('register.selectCustomerPage.emptyData')
                  : t('register.selectCustomerPage.notFound')}
              </p>
            ) : (
              pagedCustomers.map((entry) => {
                const isSelected = picked?.id === entry.id
                return (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => setPicked(entry)}
                    aria-pressed={isSelected}
                    className={combineClassNames(
                      'w-full flex items-center justify-between gap-3 px-3 py-3 text-left text-sm transition-colors cursor-pointer rounded-[6px]',
                      isSelected ? 'bg-[var(--color-mint)]' : 'hover:bg-[var(--color-subtle)]',
                    )}
                  >
                    <span className="min-w-0">
                      <span className="block truncate font-medium text-[var(--color-ink)]">
                        {entry.name}
                      </span>
                      {entry.phone ? (
                        <span className="mt-0.5 block text-xs text-[var(--color-muted)]">
                          {entry.phone}
                        </span>
                      ) : null}
                    </span>
                    <span className="flex shrink-0 items-center gap-2 text-xs font-medium text-[var(--color-brand)]">
                      {t('common.points', { count: entry.points ?? 0 })}
                      {isSelected ? <Check className="h-4 w-4" strokeWidth={2} /> : null}
                    </span>
                  </button>
                )
              })
            )}
          </div>
          {filteredCustomers.length > 0 ? (
            <Pagination
              page={safePage}
              totalPages={totalPages}
              totalItems={filteredCustomers.length}
              showingCount={pagedCustomers.length}
              onPageChange={setPage}
              pageSize={pageSize}
              pageSizeOptions={[8, 12, 24]}
              onPageSizeChange={(nextSize) => {
                setPageSize(nextSize)
                setPage(1)
              }}
            />
          ) : null}
        </div>

        <footer className="flex shrink-0 gap-2 border-t border-[var(--color-border)] px-4 py-3 sm:px-6">
          <Button variant="outline" onClick={goBack} className="min-w-[110px]">
            {t('common.cancel')}
          </Button>
          <Button
            variant="primary"
            onClick={handleConfirm}
            disabled={!picked}
            className="flex-1"
          >
            <Check className="h-4 w-4" strokeWidth={1.8} />
            <span>
              {picked
                ? t('register.selectCustomerPage.confirmPicked', { name: picked.name })
                : t('register.selectCustomerPage.title')}
            </span>
          </Button>
        </footer>
      </section>
    </div>
  )
}

export default SelectCustomerPage
