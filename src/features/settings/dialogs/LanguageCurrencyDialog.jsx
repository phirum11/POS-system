import React, { useState } from 'react'
import { Banknote, Check, Globe, RefreshCw } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Input from '../../../components/ui/Input'
import Select from '../../../components/ui/Select'
import Button from '../../../components/ui/Button'
import { DEFAULT_EXCHANGE_RATE } from '../../../config/constants'
import { useI18n } from '../../../i18n'

const LanguageCurrencyDialog = ({ open, onClose, initialValue, onSave }) => {
  const { t } = useI18n()
  const [language, setLanguage] = useState(initialValue?.language || 'km')
  const [currencyDisplay, setCurrencyDisplay] = useState(initialValue?.currencyDisplay || 'KHR')
  const [exchangeRate, setExchangeRate] = useState(
    String(initialValue?.exchangeRate || DEFAULT_EXCHANGE_RATE),
  )

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave?.({
      language,
      currencyDisplay,
      exchangeRate: Number(exchangeRate) || DEFAULT_EXCHANGE_RATE,
    })
    onClose?.()
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={t('settings.languageCurrency.title')}
      subtitle={t('settings.languageCurrency.dialogSubtitle')}
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            {t('common.cancel')}
          </Button>
          <Button type="submit" form="lang-currency-form" variant="primary" className="flex-1">
            <Check className="h-4 w-4" strokeWidth={1.8} />
            <span>{t('common.save')}</span>
          </Button>
        </>
      }
    >
      <form id="lang-currency-form" onSubmit={handleSubmit} className="space-y-3">
        <Select
          label={t('settings.languageCurrency.languageLabel')}
          icon={Globe}
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          options={[
            {
              value: 'km',
              label: (
                <span className="flex items-center gap-2">
                  <img src="/flags/kh.svg" alt="" className="h-4 w-6 rounded-[2px] object-cover" />
                  <span>ខ្មែរ</span>
                </span>
              ),
            },
            {
              value: 'en',
              label: (
                <span className="flex items-center gap-2">
                  <img src="/flags/gb.svg" alt="" className="h-4 w-6 rounded-[2px] object-cover" />
                  <span>English</span>
                </span>
              ),
            },
          ]}
        />
        <Select
          label={t('settings.languageCurrency.currencyLabel')}
          icon={Banknote}
          value={currencyDisplay}
          onChange={(e) => setCurrencyDisplay(e.target.value)}
          options={[
            { value: 'KHR', label: t('settings.languageCurrency.khrPrimary') },
            { value: 'USD', label: t('settings.languageCurrency.usdPrimary') },
          ]}
        />
        <Input
          label={t('settings.languageCurrency.rateLabel')}
          icon={RefreshCw}
          type="number"
          min="1"
          value={exchangeRate}
          onChange={(e) => setExchangeRate(e.target.value)}
        />
      </form>
    </Dialog>
  )
}

export default LanguageCurrencyDialog
