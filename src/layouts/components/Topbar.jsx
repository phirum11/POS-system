import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Bell, ReceiptText, Store } from 'lucide-react'
import { useApp, useShift } from '../../store/contexts'
import { useI18n } from '../../i18n'
import { PATHS } from '../../router/paths'
import Badge from '../../components/ui/Badge'
import Select from '../../components/ui/Select'

const Topbar = ({ onOpenNotifications }) => {
  const navigate = useNavigate()
  const { branch, branches, setBranch, settings, registerLabel, notifications } = useApp()
  const { activeShift } = useShift()
  const { language, toggleLanguage, t } = useI18n()

  const branchName = branch?.name || settings?.storeInfo?.branchSummary || ''
  const registerName = registerLabel || settings?.hardwareReceipt?.cashDrawer || ''
  const languageFlag = language === 'km' ? '/flags/kh.svg' : '/flags/gb.svg'
  const languageLabel = language === 'km' ? 'ខ្មែរ' : 'EN'

  return (
    <>
      {/* Desktop Topbar */}
      <header className="hidden lg:flex h-[58px] shrink-0 items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-white)] px-6">
        <div className="flex items-center gap-3">
          {branches.length > 0 ? (
            <Select
              aria-label={t('common.allBranches')}
              icon={Store}
              iconClassName="text-[var(--color-brand)]"
              value={branch?.id || branches[0]?.id}
              onChange={(e) => {
                const picked = branches.find((b) => String(b.id) === String(e.target.value))
                if (picked) setBranch(picked)
              }}
              options={branches.map((b) => ({ value: b.id, label: b.name }))}
              containerClassName="w-auto min-w-[165px]"
              className="h-9 border-transparent bg-transparent px-2.5 text-sm font-semibold hover:bg-[var(--color-subtle)]"
            />
          ) : branchName ? (
            <button
              type="button"
              onClick={() => navigate(PATHS.SETTINGS)}
              className="flex items-center gap-2 text-sm font-semibold text-[var(--color-ink)] hover:text-[var(--color-brand)] cursor-pointer"
            >
              <Store className="h-4 w-4 text-[var(--color-brand)]" strokeWidth={1.8} />
              <span>{branchName}</span>
            </button>
          ) : null}
        </div>

        <div className="flex items-center gap-2.5">
          <button type="button" onClick={() => navigate(PATHS.SHIFTS)} className="cursor-pointer h-[30px]">
            <Badge tone={activeShift ? 'mint' : 'neutral'}>
              {activeShift ? t('common.shiftOpen') : t('common.shiftClosedYet')}
            </Badge>
          </button>

          <button
            type="button"
            onClick={onOpenNotifications}
            aria-label={t('common.notifications')}
            className="relative flex h-9 w-9 items-center justify-center rounded-[10px] border border-[var(--color-border)] bg-[var(--color-white)] text-[var(--color-ink)] hover:bg-[var(--color-subtle)] cursor-pointer"
          >
            <Bell className="h-4 w-4" strokeWidth={1.8} />
            {notifications.length > 0 ? (
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[var(--color-red)]" />
            ) : null}
          </button>

          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={t('common.switchLanguage')}
            className="flex h-9 items-center justify-center rounded-[10px] border border-[var(--color-border)] bg-[var(--color-white)] px-3 text-xs font-medium text-[var(--color-ink)] hover:bg-[var(--color-subtle)] cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <img src={languageFlag} alt="" className="h-4 w-6 rounded-[2px] object-cover" />
              <span>{languageLabel}</span>
            </span>
          </button>
        </div>
      </header>

      {/* Tablet & Mobile Dark Header */}
      <header className="flex lg:hidden h-[58px] shrink-0 items-center justify-between bg-[var(--color-dark)] px-4 text-white">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[var(--color-lime)] text-[var(--color-dark)]">
            <ReceiptText className="h-4 w-4" strokeWidth={2} />
          </div>
          <div className="min-w-0">
            <p className="text-base font-bold leading-tight truncate">{t('common.appName')}</p>
            <p className="text-[11px] text-[var(--color-dark-text)] truncate">
              {[branchName, registerName].filter(Boolean).join(' · ')}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={t('common.switchLanguage')}
            className="flex h-9 items-center justify-center rounded-[10px] border border-[var(--color-dark-line)] bg-[var(--color-dark-hover)] px-2.5 text-xs font-medium text-white cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <img src={languageFlag} alt="" className="h-4 w-6 rounded-[2px] object-cover" />
              <span>{languageLabel}</span>
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenNotifications}
            aria-label={t('common.notifications')}
            className="relative flex h-9 w-9 items-center justify-center rounded-[10px] bg-[var(--color-brand)] text-white cursor-pointer"
          >
            <Bell className="h-4 w-4" strokeWidth={1.8} />
            {notifications.length > 0 ? (
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[var(--color-lime)]" />
            ) : null}
          </button>
        </div>
      </header>
    </>
  )
}

export default Topbar
