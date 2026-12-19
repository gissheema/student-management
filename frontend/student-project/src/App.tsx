import { useState } from 'react'
import type { FormEvent } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import DashboardPage from './DashboardPage'

import './App.css'
function AuthPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const mode = location.pathname === '/register' ? 'register' : 'login'
  const [notice, setNotice] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  function changeMode(nextMode: 'login' | 'register') {
    setNotice('')
    navigate(`/${nextMode}`)
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const password = String(formData.get('password'))
    const confirmPassword = String(formData.get('confirmPassword') ?? '')

    if (mode === 'register' && password !== confirmPassword) {
      setNotice('Those passwords do not match. Please try again.')
      return
    }

    const payload = mode === 'register'
      ? {
          name: String(formData.get('name')),
          age: Number(formData.get('age')),
          email: String(formData.get('email')),
          password,
          role: String(formData.get('role')),
          college: '6b238b1fa7e1095711660af5', // Replace with the actual college ID
        }
      : {
          email: String(formData.get('email')),
          password,
        }

    setIsSubmitting(true)
    setNotice('')

    try {
      // REST API call from frontend to the backend for login or registration
      const response = await fetch(`http://localhost:8500/api/${mode}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      let result: {
        message?: string
        token?: string
        student?: { name?: string  , role?: string, email?: string }
      } = {}

      try {
        result = await response.json() as typeof result
      } catch {
        if (!response.ok) {
          throw new Error('Could not connect to the student API. Please try again.')
        }
      }

      if (!response.ok) {
        throw new Error(result.message || 'Something went wrong. Please try again.')
      }

      if (mode === 'login' && result.token) {
        localStorage.setItem('studentToken', result.token)
        if (result.student?.name) {
          localStorage.setItem('studentName', result.student.name)
        }
        if (result.student?.role) {
          localStorage.setItem('studentRole', result.student.role)
        }
        navigate('/dashboard', { replace: true })
        return
      }

      setNotice(mode === 'register'
        ? result.message || 'Your account was created. You can now sign in.'
        : `Welcome${result.student?.name ? `, ${result.student.name}` : ''}! ${result.message || ''}`)
    } catch (error) {
      setNotice(error instanceof Error ? error.message : 'Unable to reach the server. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="auth-shell">
      <aside className="welcome-panel">
        <a className="brand" href="#home" aria-label="Campus home">
          <span className="brand-mark" aria-hidden="true">S</span>
          <span>study<span className="brand-dot">.</span>space</span>
        </a>
        <div className="welcome-copy">
          <p className="eyebrow">YOUR CAMPUS, CONNECTED</p>
          <h1>Make room<br />for what’s next.</h1>
          <p className="welcome-description">
            One place to keep your student life moving. Pick up where you left off, whenever you’re ready.
          </p>
        </div>
        <div className="campus-note">
          <span className="note-line" aria-hidden="true" />
          <p>A little progress, every day.</p>
        </div>
        <div className="panel-index" aria-hidden="true">01 — 02</div>
      </aside>

      <section className="form-panel" aria-labelledby="form-title">
        <div className="form-wrap">
          <div className="mobile-brand" aria-hidden="true">
            <span className="brand-mark">S</span>
            <span>study<span className="brand-dot">.</span>space</span>
          </div>
          <div className="form-heading">
            <p className="eyebrow">{mode === 'register' ? 'GET STARTED' : 'WELCOME BACK'}</p>
            <h2 id="form-title">{mode === 'register' ? 'Create your account' : 'Sign in to your account'}</h2>
            <p className="form-subtitle">
              {mode === 'register' ? 'A fresh start is just a few details away.' : 'Good to have you back. Let’s get you in.'}
            </p>
          </div>

          <div className="mode-switch" role="tablist" aria-label="Account access">
            <button
              className={mode === 'login' ? 'mode-tab active' : 'mode-tab'}
              id="login-tab"
              type="button"
              role="tab"
              aria-selected={mode === 'login'}
              aria-controls="auth-form"
              onClick={() => changeMode('login')}
            >
              Sign in
            </button>
            <button
              className={mode === 'register' ? 'mode-tab active' : 'mode-tab'}
              id="register-tab"
              type="button"
              role="tab"
              aria-selected={mode === 'register'}
              aria-controls="auth-form"
              onClick={() => changeMode('register')}
            >
              Create account
            </button>
          </div>

          <form id="auth-form" className="auth-form" onSubmit={handleSubmit} aria-labelledby={`${mode}-tab`}>
            {mode === 'register' && (
              <label className="field">
                <span>Full name</span>
                <input name="name" type="text" placeholder="Your name" autoComplete="name" required />
              </label>
            )}
            {mode === 'register' && (
              <label className="field">
                <span>Age</span>
                <input name="age" type="number" placeholder="Your age" min="0" step="1" required />
              </label>
            )}
            {mode === 'register' && (
              <label className="field">
                <span>Role</span>
                <select name="role" defaultValue="student" required>
                  <option value="student">Student</option>
                  <option value="leader">Leader</option>
                  <option value="sportsperson">Sportsperson</option>
                  <option value="best student">Best student</option>
                </select>
              </label>
            )}
            <label className="field">
              <span>Email address</span>
              <input name="email" type="email" placeholder="you@example.com" autoComplete="email" required />
            </label>
            <label className="field">
              <span>Password</span>
              <input
                name="password"
                type="password"
                placeholder="At least 8 characters"
                autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
                minLength={8}
                required
              />
            </label>
            {mode === 'register' && (
              <label className="field">
                <span>Confirm password</span>
                <input name="confirmPassword" type="password" placeholder="Enter your password again" autoComplete="new-password" minLength={8} required />
              </label>
            )}
            {mode === 'login' && (
              <div className="form-options">
                <label className="remember-option">
                  <input type="checkbox" name="remember" />
                  <span>Remember me</span>
                </label>
                <button className="text-button" type="button" onClick={() => setNotice('Password reset is not set up yet.')}>Forgot password?</button>
              </div>
            )}
            <button className="submit-button" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Please wait...' : mode === 'register' ? 'Create account' : 'Sign in'}
              <span aria-hidden="true">→</span>
            </button>
            <p className="notice" role="status" aria-live="polite">{notice}</p>
          </form>

          <p className="switch-prompt">
            {mode === 'register' ? 'Already have an account?' : 'New around here?'}{' '}
            <button className="text-button" type="button" onClick={() => changeMode(mode === 'register' ? 'login' : 'register')}>
              {mode === 'register' ? 'Sign in' : 'Create an account'}
            </button>
          </p>
        </div>
        <footer className="form-footer">
          <span>© 2026 study.space</span>
          <span>Made for your next chapter</span>
        </footer>
      </section>
    </main>
  )
}


function ProtectedDashboard() {
  return localStorage.getItem('studentToken')
    ? <DashboardPage />
    : <Navigate to="/login" replace />
}



function App() {
 return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to={localStorage.getItem('studentToken') ? '/dashboard' : '/login'} replace />} />
        <Route path="/login" element={<AuthPage />} />
        <Route path="/register" element={<AuthPage />} />
        <Route path="/dashboard" element={<ProtectedDashboard />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
 
}

export default App
