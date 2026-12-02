import React from 'react'
import { NavLink } from 'react-router-dom'
import { ChevronDown, ReceiptText } from 'lucide-react'
import { SIDEBAR_NAV_ITEMS, TABLET_NAV_IDS } from '../../config/navigation'
import { useApp } from '../../store/contexts'
import { useI18n } from '../../i18n'
import { NavIcon } from '../../components/shared/Icons'
import { cn } from '../../utils/cn'

const Sidebar = () => {
  const { settings, currentUser, isOnline } = useApp()
  const { t } = useI18n()
  const storeName = settings?.storeInfo?.name || ' '
  const userName = currentUser?.name || ' '
  const userRole = currentUser?.role || ' '
  const userInitial = currentUser?.name ? currentUser.name.trim().slice(0, 1) : ' '

  const tabletItems = SIDEBAR_NAV_ITEMS.filter((item) => TABLET_NAV_IDS.includes(item.id))

  return (
    <>
      {/* Desktop full sidebar (lg+) */}
      <aside className="hidden lg:flex lg:sticky lg:top-0 lg:self-start lg:h-screen lg:w-[220px] lg:shrink-0 lg:flex-col bg-[var(--color-dark)] text-white select-none">
        <div className="flex items-center gap-3 px-4 pt-5 pb-6">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[var(--color-lime)] text-[var(--color-dark)]">
            <ReceiptText className="h-5 w-5" strokeWidth={2} />
          </div>
          <div className="min-w-0">
            <p className="text-[17px] font-bold leading-tight text-white truncate">{t('common.appName')}</p>
            <p className="text-xs text-[var(--color-dark-text)] truncate">{storeName}</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1 px-2.5 overflow-y-auto">
          {SIDEBAR_NAV_ITEMS.map((item) => (
            <NavLink
              key={item.id}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                cn(
                  'group relative flex items-center gap-3 rounded-[12px] px-3.5 py-2.5 text-[14px] font-medium transition-colors',
                  isActive
                    ? 'bg-[var(--color-lime)] text-[var(--color-dark)]'
                    : 'text-[var(--color-dark-text)] hover:bg-[var(--color-dark-hover)] hover:text-white',
                )
              }
            >
              {({ isActive }) => (
                <>
                  <NavIcon name={item.icon} className="h-[18px] w-[18px] shrink-0" strokeWidth={1.8} />
                  <span className="flex-1 truncate">{t(item.labelKey)}</span>
                  {isActive ? (
                    <span className="h-4 w-[3px] rounded-full bg-[var(--color-dark)]" aria-hidden="true" />
                  ) : null}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto border-t border-[var(--color-dark-line)] px-3 py-3 space-y-3">
          <div className="flex items-center gap-2 px-1 text-xs text-[var(--color-dark-text)]">
            <span
              className={cn(
                'h-2 w-2 rounded-full',
                isOnline ? 'bg-[var(--color-lime)]' : 'bg-[var(--color-amber-bg)]',
              )}
            />
            <span>{isOnline ? t('common.online') : t('common.offline')}</span>
          </div>

          <div className="flex items-center gap-2.5 rounded-[14px] border border-[var(--color-dark-line)] bg-[var(--color-dark-hover)] px-3 py-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-lime)] text-xs font-bold text-[var(--color-dark)]">
              {userInitial}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-white truncate">{userName}</p>
              <p className="text-[11px] text-[var(--color-dark-text)] truncate">{userRole}</p>
            </div>
            <ChevronDown className="h-4 w-4 text-[var(--color-dark-text)] shrink-0" />
          </div>
        </div>
      </aside>

      {/* Tablet compact rail (md .. lg) */}
      <aside className="hidden md:flex lg:hidden md:sticky md:top-[58px] md:self-start md:h-[calc(100vh-58px)] w-[84px] shrink-0 flex-col items-center bg-[var(--color-dark)] py-3 gap-2 overflow-y-auto select-none">
        <nav className="flex w-full flex-col items-center gap-1.5 px-2">
          {tabletItems.map((item) => (
            <NavLink
              key={item.id}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                cn(
                  'flex w-full flex-col items-center justify-center gap-1 rounded-[12px] px-1.5 py-2.5 text-[11px] font-medium transition-colors text-center',
                  isActive
                    ? 'bg-[var(--color-lime)] text-[var(--color-dark)]'
                    : 'bg-[var(--color-dark-hover)]/60 text-[var(--color-dark-text)] hover:bg-[var(--color-dark-hover)]',
                )
              }
            >
              <NavIcon name={item.icon} className="h-[18px] w-[18px]" strokeWidth={1.8} />
              <span className="truncate max-w-full">{t(item.compactLabelKey)}</span>
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  )
}

export default Sidebar
