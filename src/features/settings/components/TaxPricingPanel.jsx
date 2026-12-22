import React, { useState } from 'react'
import { Check, Tag } from 'lucide-react'
import { useI18n } from '../../../i18n'
import { combineClassNames } from '../../../utils/combineClassNames'
import SettingsPanelFrame from './SettingsPanelFrame'

const TaxPricingPanel = ({ value, onSave }) => {
  const { t } = useI18n()
  const [taxMode, setTaxMode] = useState(value?.taxMode || '')
  const [rounding, setRounding] = useState(value?.rounding || '')
  const [discountPermission, setDiscountPermission] = useState(value?.discountPermission || '')

  const isDirty =
    taxMode.trim() !== (value?.taxMode || '').trim() ||
    rounding.trim() !== (value?.rounding || '').trim() ||
    discountPermission.trim() !== (value?.discountPermission || '').trim()

  const taxOptions = [
    t('settings.taxPricing.taxOptions.inclusive'),
    t('settings.taxPricing.taxOptions.exclusive'),
    t('settings.taxPricing.taxOptions.perProduct'),
    t('settings.taxPricing.taxOptions.none'),
  ]

  const roundingOptions = [
    t('settings.taxPricing.roundingOptions.none'),
    t('settings.taxPricing.roundingOptions.r100'),
    t('settings.taxPricing.roundingOptions.r500'),
  ]

  const discountOptions = [
    t('settings.taxPricing.discountOptions.all'),
    t('settings.taxPricing.discountOptions.supervisorManager'),
    t('settings.taxPricing.discountOptions.managerOnly'),
  ]

  const handleReset = () => {
    setTaxMode(value?.taxMode || '')
    setRounding(value?.rounding || '')
    setDiscountPermission(value?.discountPermission || '')
  }

  const handleSave = () => {
    onSave?.({
      taxMode: taxMode.trim(),
      rounding: rounding.trim(),
      discountPermission: discountPermission.trim(),
    })
  }

  return (
    <SettingsPanelFrame
      icon={Tag}
      title={t('settings.taxPricing.title')}
      description={t('settings.taxPricing.dialogSubtitle')}
      isDirty={isDirty}
      onSave={handleSave}
      onReset={handleReset}
    >
      <div className="space-y-2">
        <label className="block text-sm font-medium text-[var(--color-muted)]">
          {t('settings.taxPricing.taxLabel')}
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {taxOptions.map((option) => {
            const selected = taxMode === option
            return (
              <button
                key={option}
                type="button"
                onClick={() => setTaxMode(option)}
                className={combineClassNames(
                  'flex items-center justify-between gap-2 rounded-[6px] border px-3.5 py-2.5 text-left text-sm font-medium transition-colors cursor-pointer',
                  selected
                    ? 'border-[var(--color-brand)] bg-[var(--color-subtle)] text-[var(--color-ink)]'
                    : 'border-[var(--color-border)] bg-[var(--color-white)] text-[var(--color-text)] hover:bg-[var(--color-subtle)]/60',
                )}
              >
                <span>{option}</span>
                {selected ? (
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand)] text-white">
                    <Check className="h-3 w-3" strokeWidth={2.5} />
                  </span>
                ) : null}
              </button>
            )
          })}
        </div>
      </div>

      <div className="space-y-2 border-t border-[var(--color-border)] pt-4">
        <label className="block text-sm font-medium text-[var(--color-muted)]">
          {t('settings.taxPricing.roundingLabel')}
        </label>
        <div className="grid grid-cols-3 gap-2.5">
          {roundingOptions.map((option) => {
            const selected = rounding === option
            return (
              <button
                key={option}
                type="button"
                onClick={() => setRounding(option)}
                className={combineClassNames(
                  'flex items-center justify-center rounded-[6px] border px-3 py-2.5 text-sm font-medium transition-colors cursor-pointer',
                  selected
                    ? 'border-[var(--color-brand)] bg-[var(--color-brand)] text-white'
                    : 'border-[var(--color-border)] bg-[var(--color-white)] text-[var(--color-text)] hover:bg-[var(--color-subtle)]',
                )}
              >
                {option}
              </button>
            )
          })}
        </div>
      </div>

      <div className="space-y-2 border-t border-[var(--color-border)] pt-4">
        <label className="block text-sm font-medium text-[var(--color-muted)]">
          {t('settings.taxPricing.discountLabel')}
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {discountOptions.map((option) => {
            const selected = discountPermission === option
            return (
              <button
                key={option}
                type="button"
                onClick={() => setDiscountPermission(option)}
                className={combineClassNames(
                  'flex items-center justify-between gap-2 rounded-[6px] border px-3.5 py-2.5 text-left text-sm font-medium transition-colors cursor-pointer',
                  selected
                    ? 'border-[var(--color-brand)] bg-[var(--color-subtle)] text-[var(--color-ink)]'
                    : 'border-[var(--color-border)] bg-[var(--color-white)] text-[var(--color-text)] hover:bg-[var(--color-subtle)]/60',
                )}
              >
                <span className="truncate">{option}</span>
                {selected ? (
                  <Check className="h-4 w-4 shrink-0 text-[var(--color-brand)]" strokeWidth={2.2} />
                ) : null}
              </button>
            )
          })}
        </div>
      </div>
    </SettingsPanelFrame>
  )
}

export default TaxPricingPanel
