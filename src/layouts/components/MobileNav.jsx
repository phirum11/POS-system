import React from 'react'
import { NavLink } from 'react-router-dom'
import { MOBILE_NAV_IDS, SIDEBAR_NAV_ITEMS } from '../../config/navigation'
import { useI18n } from '../../i18n'
import { NavIcon } from '../../components/shared/Icons'
import { combineClassNames } from '../../utils/combineClassNames'

const MobileNav = () => {
  const { t } = useI18n()
  const items = SIDEBAR_NAV_ITEMS.filter((item) => MOBILE_NAV_IDS.includes(item.id))

  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 grid grid-cols-4 border-t border-[var(--color-border)] bg-[var(--color-white)] px-2 py-1.5">
      {items.map((item) => (
        <NavLink
          key={item.id}
          to={item.path}
          end={item.path === '/'}
          className={({ isActive }) =>
            combineClassNames(
              'flex flex-col items-center justify-center gap-0.5 rounded-[6px] py-1.5 text-[11px] font-medium transition-colors',
              isActive
                ? 'bg-[var(--color-brand)] text-white'
                : 'text-[var(--color-muted)] hover:text-[var(--color-ink)]',
            )
          }
        >
          <NavIcon name={item.icon} className="h-[18px] w-[18px]" strokeWidth={1.8} />
          <span className="truncate max-w-full">{t(item.compactLabelKey)}</span>
        </NavLink>
      ))}
    </nav>
  )
}

export default MobileNav
