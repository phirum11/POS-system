import React from 'react'
import { Check, RotateCcw } from 'lucide-react'
import Card from '../../../components/ui/Card'
import Badge from '../../../components/ui/Badge'
import Button from '../../../components/ui/Button'
import { useI18n } from '../../../i18n'

const SettingsPanelFrame = ({
  icon: Icon,
  title,
  description,
  isDirty = false,
  onSave,
  onReset,
  hideFooter = false,
  headerRight = null,
  children,
}) => {
  const { t } = useI18n()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (isDirty) onSave?.()
  }

  return (
    <Card className="overflow-hidden">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--color-border)] px-5 py-4 sm:px-6">
        <div className="flex items-start gap-3.5 min-w-0">
          {Icon ? (
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] bg-[var(--color-subtle)] text-[var(--color-brand)]">
              <Icon className="h-5 w-5" strokeWidth={1.8} />
            </span>
          ) : null}
          <div className="min-w-0">
            <h2 className="text-lg font-bold text-[var(--color-ink)]">{title}</h2>
            {description ? (
              <p className="mt-0.5 text-xs text-[var(--color-muted)]">{description}</p>
            ) : null}
          </div>
        </div>

        <div className="flex items-center gap-2">
          {headerRight}
          {!hideFooter && isDirty ? (
            <Badge tone="amber">{t('settings.unsavedChanges')}</Badge>
          ) : null}
        </div>
      </div>

      {hideFooter ? (
        <div className="p-5 sm:p-6 space-y-5">{children}</div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="p-5 sm:p-6 space-y-5">{children}</div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-border)] bg-[var(--color-subtle)]/50 px-5 py-3.5 sm:px-6">
            <span className="text-xs text-[var(--color-muted)]">
              {isDirty ? t('settings.unsavedChanges') : t('settings.allSaved')}
            </span>

            <div className="flex items-center gap-2">
              {isDirty ? (
                <Button variant="outline" size="sm" onClick={onReset}>
                  <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.8} />
                  <span>{t('settings.discardChanges')}</span>
                </Button>
              ) : null}
              <Button type="submit" variant="primary" size="sm" disabled={!isDirty}>
                <Check className="h-3.5 w-3.5" strokeWidth={2} />
                <span>{t('settings.saveChanges')}</span>
              </Button>
            </div>
          </div>
        </form>
      )}
    </Card>
  )
}

export default SettingsPanelFrame
