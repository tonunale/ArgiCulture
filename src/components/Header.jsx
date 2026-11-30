import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import AccountPanel from './AccountPanel'

const NAV = [
  { to: '/', label: 'Home', end: true },
  { to: '/explore', label: 'Explore', requiresAuth: true },
  { to: '/staples', label: 'Staples', requiresAuth: true },
  { to: '/contact', label: 'Contact', requiresAuth: true },
]

export default function Header() {
  const { user } = useAuth()

  function handleGatedClick(event) {
    if (user) {
      return
    }
    event.preventDefault()
    const panel = document.getElementById('account-panel')
    if (panel) {
      panel.open = true
    }
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" to="/">
          Agri<span>Culture</span>
        </Link>

        <nav className="site-nav" aria-label="Primary">
          {NAV.map((item) => {
            const gated = item.requiresAuth && !user
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={gated ? 'is-disabled' : undefined}
                aria-disabled={gated ? 'true' : undefined}
                tabIndex={gated ? -1 : 0}
                onClick={gated ? handleGatedClick : undefined}
              >
                {item.label}
              </NavLink>
            )
          })}
        </nav>

        <a href="../" className="back-button">
          Portfolio
        </a>

        <AccountPanel />
      </div>
    </header>
  )
}
