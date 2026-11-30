import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Eye, EyeOff, LockKeyhole, ReceiptText, UserRound } from 'lucide-react'
import Button from '../components/ui/Button'
import { PATHS } from '../router/paths'
import '../styles/login.css'

const LoginPage = () => {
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

    password.value = ''
    setShowPassword(false)
    setFeedback('unavailable')
  }

  return (
    <main className="login-page" lang="km">
      <div className="login-card">
        <div className="login-brand">
          <div className="login-wordmark">
            <span className="login-mark">
              <ReceiptText size={22} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <span lang="en">Khmer POS</span>
          </div>
          <p className="login-brand-line">
            ប្រព័ន្ធគ្រប់គ្រង<br />
            <span>ការលក់</span>
          </p>
        </div>

        <section className="login-panel" aria-labelledby="login-title">
          <div className="login-content">
            <header className="login-header">
              <h1 id="login-title">ចូលប្រើប្រព័ន្ធ</h1>
              <p>បញ្ចូលឈ្មោះអ្នកប្រើ និងពាក្យសម្ងាត់របស់អ្នក។</p>
            </header>

            <form className="login-form" onSubmit={handleSubmit} onChange={() => setFeedback(null)} noValidate>
              <div className="login-field">
                <label htmlFor="login-username">ឈ្មោះអ្នកប្រើ</label>
                <div className="login-control" data-invalid={isUsernameInvalid || undefined}>
                  <UserRound size={19} strokeWidth={1.7} aria-hidden="true" />
                  <input
                    id="login-username"
                    name="username"
                    type="text"
                    autoComplete="username"
                    autoCapitalize="none"
                    spellCheck={false}
                    placeholder="បញ្ចូលឈ្មោះអ្នកប្រើ"
                    aria-invalid={isUsernameInvalid || undefined}
                    aria-describedby={isUsernameInvalid ? 'login-username-error' : undefined}
                    required
                  />
                </div>
                {isUsernameInvalid && (
                  <p className="login-error" id="login-username-error" role="alert">
                    សូមបញ្ចូលឈ្មោះអ្នកប្រើ។
                  </p>
                )}
              </div>

              <div className="login-field">
                <label htmlFor="login-password">ពាក្យសម្ងាត់</label>
                <div className="login-control" data-invalid={isPasswordInvalid || undefined}>
                  <LockKeyhole size={19} strokeWidth={1.7} aria-hidden="true" />
                  <input
                    id="login-password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    placeholder="បញ្ចូលពាក្យសម្ងាត់"
                    aria-invalid={isPasswordInvalid || undefined}
                    aria-describedby={isPasswordInvalid ? 'login-password-error' : undefined}
                    required
                  />
                  <button
                    className="login-visibility"
                    type="button"
                    onClick={() => setShowPassword((visible) => !visible)}
                    aria-label={showPassword ? 'លាក់ពាក្យសម្ងាត់' : 'បង្ហាញពាក្យសម្ងាត់'}
                    aria-controls="login-password"
                  >
                    {showPassword ? <EyeOff size={19} aria-hidden="true" /> : <Eye size={19} aria-hidden="true" />}
                  </button>
                </div>
                {isPasswordInvalid && (
                  <p className="login-error" id="login-password-error" role="alert">
                    សូមបញ្ចូលពាក្យសម្ងាត់។
                  </p>
                )}
              </div>

              <Button className="login-submit" type="submit" variant="primary" size="lg">
                ចូលប្រើប្រព័ន្ធ
                <ArrowRight size={18} strokeWidth={1.8} aria-hidden="true" />
              </Button>

              {feedback === 'unavailable' && (
                <p className="login-notice" role="status">
                  មុខងារចូលគណនីមិនទាន់អាចប្រើបានទេ។ អ្នកអាចមើលផ្ទាំងគ្រប់គ្រងខាងក្រោម។
                </p>
              )}
            </form>

            <footer className="login-footer">
              <Link to={PATHS.DASHBOARD}>មើលផ្ទាំងគ្រប់គ្រង</Link>
            </footer>
          </div>
        </section>
      </div>
    </main>
  )
}

export default LoginPage
