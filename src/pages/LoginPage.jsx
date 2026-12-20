import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Eye, EyeOff, LockKeyhole, ReceiptText, UserRound } from 'lucide-react'
import Button from '../components/ui/Button'
import { useI18n } from '../i18n'
import { PATHS } from '../router/paths'
import { useApp } from '../store/contexts'
import '../styles/login.css'

const LoginPage = () => {
  const { language, t } = useI18n()
  const { currentUser, setCurrentUser } = useApp()
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [feedback, setFeedback] = useState(null)

  const isUsernameInvalid = feedback === 'username'
  const isPasswordInvalid = feedback === 'password'

  const handleSubmit = (event) => {
    event.preventDefault()

    const { username, password } = event.currentTarget.elements

    if (!username.value.trim()) {
      setFeedback('username')
      username.focus()
      return
    }

    if (!password.value) {
      setFeedback('password')
      password.focus()
      return
    }

    setCurrentUser((previous) => ({
      ...previous,
      id: username.value.trim(),
      name: username.value.trim(),
      role: previous?.role ?? currentUser?.role ?? ' ',
    }))
    password.value = ''
    setShowPassword(false)
    setFeedback(null)
    navigate(PATHS.DASHBOARD)
  }

  return (
    <main className="login-page" lang={language}>
      <div className="login-card">
        <div className="login-brand">
          <div className="login-wordmark">
            <span className="login-mark">
              <ReceiptText size={22} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <span lang="en">{t('common.appName')}</span>
          </div>
          <p className="login-brand-line">
            {t('login.brandLineTop')}
            <br />
            <span>{t('login.brandLineAccent')}</span>
          </p>
        </div>

        <section className="login-panel" aria-labelledby="login-title">
          <div className="login-content">
            <header className="login-header">
              <h1 id="login-title">{t('login.title')}</h1>
              <p>{t('login.subtitle')}</p>
            </header>

            <form className="login-form" onSubmit={handleSubmit} onChange={() => setFeedback(null)} noValidate>
              <div className="login-field">
                <label htmlFor="login-username">{t('login.usernameLabel')}</label>
                <div className="login-control" data-invalid={isUsernameInvalid || undefined}>
                  <UserRound size={19} strokeWidth={1.7} aria-hidden="true" />
                  <input
                    id="login-username"
                    name="username"
                    type="text"
                    autoComplete="username"
                    autoCapitalize="none"
                    spellCheck={false}
                    placeholder={t('login.usernamePlaceholder')}
                    aria-invalid={isUsernameInvalid || undefined}
                    aria-describedby={isUsernameInvalid ? 'login-username-error' : undefined}
                    required
                  />
                </div>
                {isUsernameInvalid && (
                  <p className="login-error" id="login-username-error" role="alert">
                    {t('login.usernameError')}
                  </p>
                )}
              </div>

              <div className="login-field">
                <label htmlFor="login-password">{t('login.passwordLabel')}</label>
                <div className="login-control" data-invalid={isPasswordInvalid || undefined}>
                  <LockKeyhole size={19} strokeWidth={1.7} aria-hidden="true" />
                  <input
                    id="login-password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    placeholder={t('login.passwordPlaceholder')}
                    aria-invalid={isPasswordInvalid || undefined}
                    aria-describedby={isPasswordInvalid ? 'login-password-error' : undefined}
                    required
                  />
                  <button
                    className="login-visibility"
                    type="button"
                    onClick={() => setShowPassword((visible) => !visible)}
                    aria-label={showPassword ? t('login.hidePassword') : t('login.showPassword')}
                    aria-controls="login-password"
                  >
                    {showPassword ? <EyeOff size={19} aria-hidden="true" /> : <Eye size={19} aria-hidden="true" />}
                  </button>
                </div>
                {isPasswordInvalid && (
                  <p className="login-error" id="login-password-error" role="alert">
                    {t('login.passwordError')}
                  </p>
                )}
              </div>

              <Button className="login-submit" type="submit" variant="primary" size="lg">
                {t('login.submit')}
                <ArrowRight size={18} strokeWidth={1.8} aria-hidden="true" />
              </Button>

            </form>

            <footer className="login-footer">
              <Link to={PATHS.DASHBOARD}>{t('login.viewDashboard')}</Link>
            </footer>
          </div>
        </section>
      </div>
    </main>
  )
}

export default LoginPage
