import React, { useMemo, useState } from 'react'
import { Building2, LayoutGrid, Plus, Store, X } from 'lucide-react'
import Input from '../../../components/ui/Input'
import Button from '../../../components/ui/Button'
import { useI18n } from '../../../i18n'
import { combineClassNames } from '../../../utils/combineClassNames'
import SettingsPanelFrame from './SettingsPanelFrame'

const parseBranches = (raw) =>
  String(raw || '')
    .split(/[·,،\n]+/)
    .map((s) => s.trim())
    .filter(Boolean)

const StoreInfoPanel = ({ value, onSave }) => {
  const { t } = useI18n()
  const [name, setName] = useState(value?.name || '')
  const [businessType, setBusinessType] = useState(value?.businessType || '')
  const [branches, setBranches] = useState(() => parseBranches(value?.branchSummary))
  const [newBranch, setNewBranch] = useState('')

  const branchSummary = useMemo(() => branches.join(' · '), [branches])

  const isDirty =
    name.trim() !== (value?.name || '').trim() ||
    businessType.trim() !== (value?.businessType || '').trim() ||
    branchSummary !== parseBranches(value?.branchSummary).join(' · ')

  const businessPresets = [
    t('settings.storeInfo.typePresets.cafeRetail'),
    t('settings.storeInfo.typePresets.cafe'),
    t('settings.storeInfo.typePresets.retail'),
    t('settings.storeInfo.typePresets.restaurant'),
  ]

  const handleAddBranch = () => {
    const trimmed = newBranch.trim()
    if (!trimmed) return
    if (!branches.includes(trimmed)) {
      setBranches((prev) => [...prev, trimmed])
    }
    setNewBranch('')
  }

  const handleRemoveBranch = (target) => {
    setBranches((prev) => prev.filter((item) => item !== target))
  }

  const handleReset = () => {
    setName(value?.name || '')
    setBusinessType(value?.businessType || '')
    setBranches(parseBranches(value?.branchSummary))
    setNewBranch('')
  }

  const handleSave = () => {
    onSave?.({
      name: name.trim(),
      businessType: businessType.trim(),
      branchSummary,
    })
  }

  return (
    <SettingsPanelFrame
      icon={Store}
      title={t('settings.storeInfo.title')}
      description={t('settings.storeInfo.dialogSubtitle')}
      isDirty={isDirty}
      onSave={handleSave}
      onReset={handleReset}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label={t('settings.storeInfo.nameLabel')}
          icon={Store}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={t('settings.storeInfo.namePlaceholder')}
        />
        <Input
          label={t('settings.storeInfo.typeLabel')}
          icon={LayoutGrid}
          value={businessType}
          onChange={(e) => setBusinessType(e.target.value)}
          placeholder={t('settings.storeInfo.typePlaceholder')}
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {businessPresets.map((preset) => {
          const active = businessType.trim() === preset
          return (
            <button
              key={preset}
              type="button"
              onClick={() => setBusinessType(preset)}
              className={combineClassNames(
                'rounded-[4px] border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer',
                active
                  ? 'border-[var(--color-brand)] bg-[var(--color-brand)] text-white'
                  : 'border-[var(--color-border)] bg-[var(--color-white)] text-[var(--color-muted)] hover:bg-[var(--color-subtle)] hover:text-[var(--color-ink)]',
              )}
            >
              {preset}
            </button>
          )
        })}
      </div>

      <div className="space-y-3 border-t border-[var(--color-border)] pt-4">
        <div>
          <label className="block text-sm font-medium text-[var(--color-muted)]">
            {t('settings.storeInfo.branchLabel')}
          </label>
          <p className="mt-0.5 text-xs text-[var(--color-quiet)]">
            {t('settings.storeInfo.branchHint')}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {branches.length === 0 ? (
            <p className="text-xs text-[var(--color-quiet)]">{t('settings.storeInfo.noBranches')}</p>
          ) : (
            branches.map((branchName) => (
              <span
                key={branchName}
                className="inline-flex items-center gap-1.5 rounded-[6px] border border-[var(--color-border)] bg-[var(--color-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--color-ink)]"
              >
                <Building2 className="h-3.5 w-3.5 text-[var(--color-muted)]" strokeWidth={1.8} />
                <span>{branchName}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveBranch(branchName)}
                  className="ml-0.5 rounded p-0.5 text-[var(--color-muted)] hover:bg-[var(--color-border)] hover:text-[var(--color-ink)] cursor-pointer"
                  aria-label={`Remove ${branchName}`}
                >
                  <X className="h-3.5 w-3.5" strokeWidth={2} />
                </button>
              </span>
            ))
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          <Input
            containerClassName="flex-1"
            icon={Building2}
            value={newBranch}
            onChange={(e) => setNewBranch(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault()
                handleAddBranch()
              }
            }}
            placeholder={t('settings.storeInfo.branchPlaceholder')}
          />
          <Button variant="outline" onClick={handleAddBranch} disabled={!newBranch.trim()}>
            <Plus className="h-4 w-4" strokeWidth={1.8} />
            <span>{t('settings.storeInfo.addBranch')}</span>
          </Button>
        </div>
      </div>
    </SettingsPanelFrame>
  )
}

export default StoreInfoPanel
