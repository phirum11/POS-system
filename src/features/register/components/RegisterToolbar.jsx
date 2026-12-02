import React from 'react'
import { Scale } from 'lucide-react'
import SearchInput from '../../../components/ui/SearchInput'
import Button from '../../../components/ui/Button'
import { BarcodeScanIcon } from '../../../components/shared/Icons'
import { useI18n } from '../../../i18n'

const RegisterToolbar = ({
  searchRef,
  searchQuery,
  onSearchChange,
  onOpenBarcode,
  onOpenWeight,
}) => {
  const { t } = useI18n()

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <SearchInput
        ref={searchRef}
        value={searchQuery}
        onChange={(e) => onSearchChange?.(e.target.value)}
        placeholder={t('register.searchPlaceholder')}
      />

      <Button variant="outline" onClick={onOpenBarcode} className="shrink-0">
        <BarcodeScanIcon className="h-4 w-4" strokeWidth={1.8} />
        <span className="hidden sm:inline">{t('register.scanBarcode')}</span>
      </Button>

      <Button variant="outline" onClick={onOpenWeight} className="hidden md:inline-flex shrink-0">
        <Scale className="h-4 w-4" strokeWidth={1.8} />
        <span>{t('register.weightSale')}</span>
      </Button>
    </div>
  )
}

export default RegisterToolbar
