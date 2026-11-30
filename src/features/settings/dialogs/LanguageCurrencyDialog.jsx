import React, { useState } from 'react'
import { Banknote, Check, Globe, RefreshCw } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Input from '../../../components/ui/Input'
import Select from '../../../components/ui/Select'
import Button from '../../../components/ui/Button'
import { DEFAULT_EXCHANGE_RATE } from '../../../config/constants'

const LanguageCurrencyDialog = ({ open, onClose, initialValue, onSave }) => {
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
      title="ភាសា និងរូបិយប័ណ្ណ"
      subtitle="ជ្រើសភាសា រូបិយប័ណ្ណចម្បង និងអត្រាហាង"
      footer={
        <>
          <Button variant="outline" onClick={onClose} className="min-w-[110px]">
            បោះបង់
          </Button>
          <Button type="submit" form="lang-currency-form" variant="primary" className="flex-1">
            <Check className="h-4 w-4" strokeWidth={1.8} />
            <span>រក្សាទុក</span>
          </Button>
        </>
      }
    >
      <form id="lang-currency-form" onSubmit={handleSubmit} className="space-y-3">
        <Select
          label="ភាសា"
          icon={Globe}
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          options={[
            { value: 'km', label: 'ខ្មែរ' },
            { value: 'en', label: 'English' },
          ]}
        />
        <Select
          label="រូបិយប័ណ្ណ"
          icon={Banknote}
          value={currencyDisplay}
          onChange={(e) => setCurrencyDisplay(e.target.value)}
          options={[
            { value: 'KHR', label: 'KHR ចម្បង · USD រង' },
            { value: 'USD', label: 'USD ចម្បង · KHR រង' },
          ]}
        />
        <Input
          label="អត្រាហាង (1 USD = KHR)"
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
