import React from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import { useI18n } from '../i18n'
import { PATHS } from '../router/paths'

const NotFoundPage = () => {
  const navigate = useNavigate()
  const { t } = useI18n()

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--color-canvas)] p-4">
      <Card className="max-w-md w-full p-8 text-center space-y-4">
        <p className="text-4xl font-bold text-[var(--color-brand)]">404</p>
        <h1 className="text-xl font-bold text-[var(--color-ink)]">{t('notFound.title')}</h1>
        <p className="text-sm text-[var(--color-muted)]">{t('notFound.description')}</p>
        <Button variant="primary" onClick={() => navigate(PATHS.DASHBOARD)} className="w-full">
          <ArrowLeft className="h-4 w-4" strokeWidth={1.8} />
          <span>{t('notFound.backDashboard')}</span>
        </Button>
      </Card>
    </div>
  )
}

export default NotFoundPage
