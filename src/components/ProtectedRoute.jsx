import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

/** Blocks guests from protected pages; sends them home with a redirect hint. */
export default function ProtectedRoute({ children }) {
  const { user, authReady } = useAuth()
  const location = useLocation()

  if (!authReady) {
    return null
  }

  if (!user) {
    return (
      <Navigate
        to="/"
        replace
        state={{
          from: location.pathname,
          authMessage: 'Sign in or create an account to open that page.',
        }}
      />
    )
  }

  return children
}
