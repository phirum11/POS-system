import React from 'react'
import { Outlet } from 'react-router-dom'
import Toast from '../components/ui/Toast'

const FullscreenLayout = () => {
  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-ink)] p-4 sm:p-6">
      <Outlet />
      <Toast />
    </div>
  )
}

export default FullscreenLayout
