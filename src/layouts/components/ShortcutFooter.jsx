import React from 'react'
import { BarcodeScanIcon } from '../../components/shared/Icons'
import { useI18n } from '../../i18n'

const ShortcutFooter = () => {
  const { t } = useI18n()

  return (
    <div className="hidden lg:flex items-center justify-between pt-3 text-xs text-[var(--color-muted)]">
      <div className="flex items-center gap-3">
        <span className="inline-flex items-center gap-1.5">
          <BarcodeScanIcon className="h-3.5 w-3.5" strokeWidth={1.8} />
          <span>{t('register.shortcutScan')}</span>
        </span>
        <span>·</span>
        <span>{t('register.shortcutSearch')}</span>
      </div>
      <span>KHR / USD</span>
    </div>
  )
}

export default ShortcutFooter
