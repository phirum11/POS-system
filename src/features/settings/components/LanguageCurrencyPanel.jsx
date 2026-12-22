import React, { useState } from 'react'
import { Check, Globe, RefreshCw } from 'lucide-react'
import Input from '../../../components/ui/Input'
import { DEFAULT_EXCHANGE_RATE } from '../../../config/constants'
import { useI18n } from '../../../i18n'
import { combineClassNames } from '../../../utils/combineClassNames'
import SettingsPanelFrame from './SettingsPanelFrame'

const RATE_PRESETS = [4000, 4050, 4100]

const LanguageCurrencyPanel = ({ value, onSave }) => {
  const { t } = useI18n()
  const [language, setLanguage] = useState(value?.language || 'km')
  const [currencyDisplay, setCurrencyDisplay] = useState(value?.currencyDisplay || 'KHR')
  const [exchangeRate, setExchangeRate] = useState(
    String(value?.exchangeRate || DEFAULT_EXCHANGE_RATE),
  )

  const numericRate = Math.max(1, Number(exchangeRate) || DEFAULT_EXCHANGE_RATE)
  const initialRate = Number(value?.exchangeRate || DEFAULT_EXCHANGE_RATE)

  const isDirty =
    language !== (value?.language || 'km') ||
    currencyDisplay !== (value?.currencyDisplay || 'KHR') ||
    numericRate !== initialRate

  const handleReset = () => {
    setLanguage(value?.language || 'km')
    setCurrencyDisplay(value?.currencyDisplay || 'KHR')
    setExchangeRate(String(value?.exchangeRate || DEFAULT_EXCHANGE_RATE))
  }

  const handleSave = () => {
    onSave?.({
      language,
      currencyDisplay,
      exchangeRate: numericRate,
    })
  }

  const languages = [
    { id: 'km', label: 'ភាសាខ្មែរ', sub: 'Khmer', flag: '/flags/kh.svg' },
    { id: 'en', label: 'English', sub: 'អង់គ្លេស', flag: '/flags/gb.svg' },
  ]

  const currencies = [
    {
      id: 'KHR',
      title: t('settings.languageCurrency.khrPrimary'),
      desc: t('settings.languageCurrency.khrDesc'),
      sample: `${numericRate.toLocaleString()} ៛`,
    },
    {
      id: 'USD',
      title: t('settings.languageCurrency.usdPrimary'),
      desc: t('settings.languageCurrency.usdDesc'),
      sample: '$1.00',
    },
  ]

  return (
    <SettingsPanelFrame
      icon={Globe}
      title={t('settings.languageCurrency.title')}
      description={t('settings.languageCurrency.dialogSubtitle')}
      isDirty={isDirty}
      onSave={handleSave}
      onReset={handleReset}
    >
      <div className="space-y-2">
        <label className="block text-sm font-medium text-[var(--color-muted)]">
          {t('settings.languageCurrency.languageLabel')}
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {languages.map((lang) => {
            const selected = language === lang.id
            return (
              <button
                key={lang.id}
                type="button"
                onClick={() => setLanguage(lang.id)}
                className={combineClassNames(
                  'flex items-center justify-between gap-3 rounded-[6px] border p-3.5 text-left transition-colors cursor-pointer',
                  selected
                    ? 'border-[var(--color-brand)] bg-[var(--color-subtle)]'
                    : 'border-[var(--color-border)] bg-[var(--color-white)] hover:bg-[var(--color-subtle)]/60',
                )}
              >
                <div className="flex items-center gap-3">
                  <img
                    src={lang.flag}
                    alt=""
                    className="h-5 w-7 rounded-[2px] border border-[var(--color-border)] object-cover"
                  />
                  <div>
                    <div className="text-sm font-semibold text-[var(--color-ink)]">{lang.label}</div>
                    <div className="text-xs text-[var(--color-muted)]">{lang.sub}</div>
                  </div>
                </div>
                {selected ? (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--color-brand)] text-white">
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
          {t('settings.languageCurrency.currencyLabel')}
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {currencies.map((curr) => {
            const selected = currencyDisplay === curr.id
            return (
              <button
                key={curr.id}
                type="button"
                onClick={() => setCurrencyDisplay(curr.id)}
                className={combineClassNames(
                  'flex flex-col justify-between gap-2 rounded-[6px] border p-3.5 text-left transition-colors cursor-pointer',
                  selected
                    ? 'border-[var(--color-brand)] bg-[var(--color-subtle)]'
                    : 'border-[var(--color-border)] bg-[var(--color-white)] hover:bg-[var(--color-subtle)]/60',
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-sm font-semibold text-[var(--color-ink)]">{curr.title}</span>
                  <span className="rounded-[4px] border border-[var(--color-border)] bg-[var(--color-white)] px-2 py-0.5 text-xs font-semibold text-[var(--color-ink)]">
                    {curr.sample}
                  </span>
                </div>
                <p className="text-xs text-[var(--color-muted)]">{curr.desc}</p>
              </button>
            )
          })}
        </div>
      </div>

      <div className="space-y-3 border-t border-[var(--color-border)] pt-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
          <Input
            label={t('settings.languageCurrency.rateLabel')}
            icon={RefreshCw}
            type="number"
            min="1"
            step="50"
            value={exchangeRate}
            onChange={(e) => setExchangeRate(e.target.value)}
          />
          <div className="flex flex-wrap items-center gap-2 pb-1">
            {RATE_PRESETS.map((rate) => (
              <button
                key={rate}
                type="button"
                onClick={() => setExchangeRate(String(rate))}
                className={combineClassNames(
                  'rounded-[4px] border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                  numericRate === rate
                    ? 'border-[var(--color-brand)] bg-[var(--color-brand)] text-white'
                    : 'border-[var(--color-border)] bg-[var(--color-white)] text-[var(--color-muted)] hover:bg-[var(--color-subtle)]',
                )}
              >
                {rate.toLocaleString()} ៛
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 rounded-[6px] border border-[var(--color-border)] bg-[var(--color-subtle)]/60 px-3.5 py-2.5 text-xs">
          <span className="font-medium text-[var(--color-muted)]">
            {t('settings.languageCurrency.ratePreview')}
          </span>
          <div className="flex flex-wrap items-center gap-3 font-semibold text-[var(--color-ink)]">
            <span>$1.00 = {numericRate.toLocaleString()} ៛</span>
            <span className="text-[var(--color-border)]">|</span>
            <span>$10.00 = {(numericRate * 10).toLocaleString()} ៛</span>
          </div>
        </div>
      </div>
    </SettingsPanelFrame>
  )
}

export default LanguageCurrencyPanel
