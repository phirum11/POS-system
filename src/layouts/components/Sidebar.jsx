import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { ChevronDown, ChevronUp, LogOut } from 'lucide-react'
import { SIDEBAR_NAV_ITEMS, TABLET_NAV_IDS } from '../../config/navigation'
import { useApp } from '../../store/contexts'
import { useI18n } from '../../i18n'
import { NavIcon } from '../../components/shared/Icons'
import { combineClassNames } from '../../utils/combineClassNames'
import logo from '../../assets/khmer-pos-icon.png'
import { PATHS } from '../../router/paths'

const Sidebar = () => {
  const { settings, currentUser, setCurrentUser } = useApp()
  const [logoutOpen, setLogoutOpen] = useState(false)
  const { t } = useI18n()
  const navigate = useNavigate()
  const storeName = settings?.storeInfo?.name ?? ' '
  const userName = currentUser?.name ?? ' '
  const userRole = currentUser?.role ?? ' '
  const userInitial = currentUser?.name ? currentUser.name.trim().slice(0, 1) : ' '

  const tabletItems = SIDEBAR_NAV_ITEMS.filter((item) => TABLET_NAV_IDS.includes(item.id))

  return (
    <>
      {/* Desktop full sidebar (lg+) */}
      <aside className="hidden lg:flex lg:sticky lg:top-0 lg:self-start lg:h-screen lg:w-[220px] lg:shrink-0 lg:flex-col bg-[var(--color-dark)] text-white select-none">
        <div className="flex items-center gap-3 px-4 pt-5 pb-6">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] text-[var(--color-dark)]">
            <img src={logo} alt="Logo" className="h-full w-full" />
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
                combineClassNames(
                  'group relative flex items-center gap-3 rounded-[6px] px-3.5 py-2.5 text-[14px] font-medium transition-colors',
                  isActive
                    ? 'bg-[var(--color-dark-hover)] text-white'
                    : 'text-[var(--color-dark-text)] hover:bg-[var(--color-dark-hover)] hover:text-white',
                )
              }
            >
              <>
                <NavIcon name={item.icon} className="h-[18px] w-[18px] shrink-0" strokeWidth={1.8} />
                <span className="flex-1 truncate">{t(item.labelKey)}</span>
              </>
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto border-t border-[var(--color-dark-line)] px-3 py-3">
          <div className="relative">
            {logoutOpen && (
              <div id="sidebar-account-menu" className="absolute inset-x-0 bottom-full z-20 mb-2 rounded-[6px] border border-[var(--color-dark-line)] bg-[var(--color-dark)] p-1 ">
                <button
                  type="button"
                  onClick={() => {
                    setCurrentUser(null)
                    setLogoutOpen(false)
                    navigate(PATHS.LOGIN)
                  }}
                  className="flex w-full items-center gap-2.5 rounded-[6px] px-3 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--color-dark-hover)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-lime)]"
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  <span>{t('login.logout')}</span>
                </button>
              </div>
            )}
            <button
              type="button"
              onClick={() => setLogoutOpen((open) => !open)}
              className="flex w-full items-center gap-2.5 rounded-[6px] border border-[var(--color-dark-line)] bg-[var(--color-dark-hover)] px-3 py-2.5 text-left cursor-pointer transition-colors hover:border-[var(--color-lime)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-lime)]"
              aria-expanded={logoutOpen}
              aria-controls="sidebar-account-menu"
              aria-label={userName}
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] bg-[var(--color-lime)] text-xs font-bold text-[var(--color-dark)]">
                {userInitial}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-white truncate">{userName}</p>
                <p className="text-[11px] text-[var(--color-dark-text)] truncate">{userRole}</p>
              </div>
              {logoutOpen ? (
                <ChevronUp className="h-4 w-4 shrink-0 text-[var(--color-dark-text)]" />
              ) : (
                <ChevronDown className="h-4 w-4 shrink-0 text-[var(--color-dark-text)]" />
              )}
            </button>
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
              aria-label={t(item.compactLabelKey)}
              title={t(item.compactLabelKey)}
              className={({ isActive }) =>
                combineClassNames(
                  'flex w-full flex-col items-center justify-center rounded-[6px] px-1.5 py-2.5 text-[11px] font-medium transition-colors text-center',
                  isActive
                    ? 'bg-[var(--color-dark-hover)] text-white'
                    : 'bg-[var(--color-dark-hover)]/60 text-[var(--color-dark-text)] hover:bg-[var(--color-dark-hover)]',
                )
              }
            >
              <NavIcon name={item.icon} className="h-[18px] w-[18px]" strokeWidth={1.8} />
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  )
}

export default Sidebar
