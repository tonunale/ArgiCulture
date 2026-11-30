import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import StatusMessage from './StatusMessage'

/**
 * Header account menu: sign in / sign up for guests,
 * change password / sign out for signed-in users.
 */
export default function AccountPanel() {
  const { user, signIn, signUp, logOut, changePassword } = useAuth()
  const [open, setOpen] = useState(false)
  const [tab, setTab] = useState('signin')
  const [status, setStatus] = useState({ message: '', isError: false })

  async function handleSignIn(event) {
    event.preventDefault()
    const form = event.currentTarget
    const email = form.email.value.trim()
    const password = form.password.value
    setStatus({ message: '', isError: false })
    const result = await signIn(email, password)
    if (result.ok) {
      setStatus({ message: 'Signed in successfully.', isError: false })
      form.reset()
    } else {
      setStatus({ message: result.error, isError: true })
    }
  }

  async function handleSignUp(event) {
    event.preventDefault()
    const form = event.currentTarget
    const email = form.email.value.trim()
    const password = form.password.value
    setStatus({ message: '', isError: false })
    const result = await signUp(email, password)
    if (result.ok) {
      setStatus({
        message: 'Account created. You are signed in.',
        isError: false,
      })
      form.reset()
    } else {
      setStatus({ message: result.error, isError: true })
    }
  }

  async function handlePassword(event) {
    event.preventDefault()
    const form = event.currentTarget
    const newPassword = form.password.value
    setStatus({ message: '', isError: false })
    const result = await changePassword(newPassword)
    if (result.ok) {
      setStatus({ message: 'Password updated.', isError: false })
      form.reset()
    } else {
      setStatus({ message: result.error, isError: true })
    }
  }

  async function handleSignOut() {
    setStatus({ message: '', isError: false })
    const result = await logOut()
    if (result.ok) {
      setStatus({ message: 'Signed out.', isError: false })
      setOpen(false)
    } else {
      setStatus({ message: result.error, isError: true })
    }
  }

  return (
    <>
      {user?.email ? (
        <p className="auth-badge" role="status" aria-live="polite">
          You’re signed in as {user.email}
        </p>
      ) : null}

      <details
        className="signin"
        id="account-panel"
        open={open}
        onToggle={(e) => setOpen(e.currentTarget.open)}
      >
        <summary
          id="account-summary"
          aria-label={
            user
              ? `Open account menu for ${user.email || 'signed-in user'}`
              : 'Open sign in and sign up menu'
          }
        >
          {user ? 'Account' : 'Sign in'}
        </summary>

        <div className="account-panel" id="account-panel-body">
          {!user ? (
            <div id="auth-guest" className="auth-section">
              <p className="auth-help" id="auth-help-text">
                Sign in to open Explore, Staples, Regions, and Contact.
              </p>

              <div className="auth-tabs" role="tablist" aria-label="Account actions">
                <button
                  type="button"
                  className={`auth-tab${tab === 'signin' ? ' is-active' : ''}`}
                  role="tab"
                  aria-selected={tab === 'signin'}
                  aria-controls="signin-form"
                  id="tab-signin"
                  onClick={() => {
                    setTab('signin')
                    setStatus({ message: '', isError: false })
                  }}
                >
                  Sign in
                </button>
                <button
                  type="button"
                  className={`auth-tab${tab === 'signup' ? ' is-active' : ''}`}
                  role="tab"
                  aria-selected={tab === 'signup'}
                  aria-controls="signup-form"
                  id="tab-signup"
                  onClick={() => {
                    setTab('signup')
                    setStatus({ message: '', isError: false })
                  }}
                >
                  Sign up
                </button>
              </div>

              {tab === 'signin' ? (
                <form
                  id="signin-form"
                  className="login-form auth-form"
                  aria-label="Sign in"
                  aria-labelledby="tab-signin"
                  onSubmit={handleSignIn}
                >
                  <label htmlFor="signin-email">Email</label>
                  <input
                    id="signin-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                  />
                  <label htmlFor="signin-password">Password</label>
                  <input
                    id="signin-password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    required
                    minLength={6}
                  />
                  <button type="submit">Sign in</button>
                </form>
              ) : (
                <form
                  id="signup-form"
                  className="login-form auth-form"
                  aria-label="Create account"
                  aria-labelledby="tab-signup"
                  onSubmit={handleSignUp}
                >
                  <label htmlFor="signup-email">Email</label>
                  <input
                    id="signup-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                  />
                  <label htmlFor="signup-password">
                    Password (min 6 characters)
                  </label>
                  <input
                    id="signup-password"
                    name="password"
                    type="password"
                    autoComplete="new-password"
                    required
                    minLength={6}
                  />
                  <button type="submit">Create account</button>
                </form>
              )}
            </div>
          ) : (
            <div id="auth-user" className="auth-section">
              <p className="auth-user-line">
                Manage password or sign out for{' '}
                <strong id="auth-user-email">{user.email}</strong>.
              </p>
              <form
                id="password-form"
                className="login-form auth-form"
                aria-label="Change password"
                onSubmit={handlePassword}
              >
                <label htmlFor="new-password">New password</label>
                <input
                  id="new-password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  required
                  minLength={6}
                />
                <button type="submit">Update password</button>
              </form>
              <button
                type="button"
                id="signout-button"
                className="btn btn-ghost auth-signout"
                onClick={handleSignOut}
              >
                Sign out
              </button>
            </div>
          )}

          <StatusMessage message={status.message} isError={status.isError} />
        </div>
      </details>
    </>
  )
}
