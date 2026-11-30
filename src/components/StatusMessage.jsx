/** Inline success/error feedback driven by React state (never window.alert). */
export default function StatusMessage({ message, isError = false }) {
  if (!message) {
    return null
  }

  return (
    <p
      className={`signin-status ${isError ? 'is-error' : 'is-success'}`}
      role="status"
      aria-live="polite"
    >
      {message}
    </p>
  )
}
