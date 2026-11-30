import React from 'react'
import { Scale } from 'lucide-react'
import SearchInput from '../../../components/ui/SearchInput'
import Button from '../../../components/ui/Button'
import { BarcodeScanIcon } from '../../../components/shared/Icons'

const RegisterToolbar = ({
  searchRef,
  searchQuery,
  onSearchChange,
  onOpenBarcode,
  onOpenWeight,
}) => {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <SearchInput
        ref={searchRef}
        value={searchQuery}
        onChange={(e) => onSearchChange?.(e.target.value)}
        placeholder="ស្វែងរកឈ្មោះ លេខ SKU ឬបាកូដ"
      />

      <Button variant="outline" onClick={onOpenBarcode} className="shrink-0">
        <BarcodeScanIcon className="h-4 w-4" strokeWidth={1.8} />
        <span className="hidden sm:inline">ស្កេនបាកូដ</span>
      </Button>

      <Button variant="outline" onClick={onOpenWeight} className="hidden md:inline-flex shrink-0">
        <Scale className="h-4 w-4" strokeWidth={1.8} />
        <span>លក់តាមទម្ងន់</span>
      </Button>
    </div>
  )
}

export default RegisterToolbar
