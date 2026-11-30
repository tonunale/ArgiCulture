import { useAuth } from '../context/AuthContext'

/** Full-screen overlay shown during Firebase / network work. */
export default function WorkingSpinner() {
  const { working, workingMessage } = useAuth()

  if (!working) {
    return null
  }

  return (
    <div
      id="working-overlay"
      className="working-overlay"
      role="status"
      aria-live="polite"
    >
      <div className="working-card">
        <div className="spinner" aria-hidden="true" />
        <p id="working-message">{workingMessage || 'Working…'}</p>
      </div>
    </div>
  )
}
