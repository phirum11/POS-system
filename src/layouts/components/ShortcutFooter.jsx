import React from 'react'
import { BarcodeScanIcon } from '../../components/shared/Icons'

const ShortcutFooter = () => {
  return (
    <div className="hidden lg:flex items-center justify-between pt-3 text-xs text-[var(--color-muted)]">
      <div className="flex items-center gap-3">
        <span className="inline-flex items-center gap-1.5">
          <BarcodeScanIcon className="h-3.5 w-3.5" strokeWidth={1.8} />
          <span>F2 ស្កេនបាកូដ</span>
        </span>
        <span>·</span>
        <span>F4 ស្វែងរក</span>
      </div>
      <span>KHR / USD</span>
    </div>
  )
}

export default ShortcutFooter
