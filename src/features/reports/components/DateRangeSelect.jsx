import React from 'react'
import { Clock } from 'lucide-react'
import Select from '../../../components/ui/Select'
import { useI18n } from '../../../i18n'
import { REPORT_RANGES } from '../reportRanges'

const DateRangeSelect = ({ value, onChange }) => {
  const { t } = useI18n()

  const options = Object.entries(REPORT_RANGES).map(([range, { labelKey }]) => ({
    value: range,
    label: t(labelKey),
  }))

  return (
    <Select
      icon={Clock}
      iconClassName="text-[var(--color-brand)]"
      containerClassName="w-48 max-w-full"
      aria-label={t('reportRanges.ariaLabel')}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      options={options}
    />
  )
}

export default DateRangeSelect
