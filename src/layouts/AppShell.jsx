import React, { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import MobileNav from './components/MobileNav'
import Dialog from '../components/ui/Dialog'
import Button from '../components/ui/Button'
import Toast from '../components/ui/Toast'
import { useApp } from '../store/contexts'
import { useI18n } from '../i18n'

const AppShell = () => {
  const { notifications } = useApp()
  const { t } = useI18n()
  const [notifOpen, setNotifOpen] = useState(false)

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[var(--color-canvas)] text-[var(--color-ink)]">
      {/* On tablet (<lg, >=md), topbar spans full width above rail+content */}
      <div className="sticky top-0 z-30 lg:hidden">
        <Topbar onOpenNotifications={() => setNotifOpen(true)} />
      </div>

      <div className="flex flex-1 min-h-0">
        <Sidebar />

        <div className="flex flex-1 flex-col min-w-0 min-h-0">
          <div className="hidden lg:block sticky top-0 z-30">
            <Topbar onOpenNotifications={() => setNotifOpen(true)} />
          </div>

          <main className="flex-1 min-w-0 p-4 sm:p-6 pb-24 md:pb-6 overflow-x-clip">
            <Outlet />
          </main>
        </div>
      </div>

      <MobileNav />
      <Toast />

      <Dialog
        open={notifOpen}
        onClose={() => setNotifOpen(false)}
        title={t('notificationsDialog.title')}
        subtitle={t('notificationsDialog.subtitle')}
        footer={
          <Button variant="primary" onClick={() => setNotifOpen(false)} className="w-full">
            {t('common.close')}
          </Button>
        }
      >
        {notifications.length === 0 ? (
          <div className="rounded-[14px] border border-[var(--color-border)] bg-[var(--color-subtle)] p-6 text-center text-sm text-[var(--color-muted)]">
            {t('notificationsDialog.empty')}
          </div>
        ) : (
          <ul className="space-y-2">
            {notifications.map((n, idx) => (
              <li
                key={n.id || idx}
                className="rounded-[12px] border border-[var(--color-border)] bg-[var(--color-white)] px-4 py-3 text-sm text-[var(--color-ink)]"
              >
                {n.message}
              </li>
            ))}
          </ul>
        )}
      </Dialog>
    </div>
  )
}

export default AppShell
