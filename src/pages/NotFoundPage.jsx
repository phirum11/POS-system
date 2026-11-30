import React from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import { PATHS } from '../router/paths'

const NotFoundPage = () => {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--color-canvas)] p-4">
      <Card className="max-w-md w-full p-8 text-center space-y-4">
        <p className="text-4xl font-bold text-[var(--color-brand)]">404</p>
        <h1 className="text-xl font-bold text-[var(--color-ink)]">រកមិនឃើញទំព័រនេះទេ</h1>
        <p className="text-sm text-[var(--color-muted)]">
          តំណដែលអ្នកបានបើកមិនត្រឹមត្រូវ ឬត្រូវបានផ្លាស់ប្តូរ
        </p>
        <Button variant="primary" onClick={() => navigate(PATHS.DASHBOARD)} className="w-full">
          <ArrowLeft className="h-4 w-4" strokeWidth={1.8} />
          <span>ត្រឡប់ទៅទិដ្ឋភាពទូទៅ</span>
        </Button>
      </Card>
    </div>
  )
}

export default NotFoundPage
