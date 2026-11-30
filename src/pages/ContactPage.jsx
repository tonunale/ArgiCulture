import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { saveContactMessage } from '../firebase/contact'
import { formatFirebaseError } from '../firebase/errors'
import StatusMessage from '../components/StatusMessage'

const TOPICS = [
  { value: 'explorer', label: 'Interactive explorer' },
  { value: 'staples', label: 'Staples data' },
  { value: 'course', label: 'Course question' },
  { value: 'other', label: 'Other' },
]

/** Contact Us form — uploads to Firestore after login. */
export default function ContactPage() {
  const { user, setWorking, setWorkingMessage } = useAuth()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [topic, setTopic] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState({ message: '', isError: false })
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (user?.email) {
      setEmail(user.email)
    }
  }, [user])

  async function handleSubmit(event) {
    event.preventDefault()

    if (!user) {
      setStatus({
        message: 'Sign in before sending a message.',
        isError: true,
      })
      return
    }

    const values = {
      name: name.trim(),
      email: email.trim(),
      topic,
      message: message.trim(),
    }

    if (!values.name || !values.email || !values.topic || !values.message) {
      setStatus({
        message: 'Please complete every field before sending.',
        isError: true,
      })
      return
    }

    setSubmitting(true)
    setWorking(true)
    setWorkingMessage('Sending your message…')
    setStatus({ message: '', isError: false })

    try {
      const docRef = await saveContactMessage(values, user)
      setStatus({
        message: `Message received and stored (id: ${docRef.id}). Thank you!`,
        isError: false,
      })
      setName('')
      setTopic('')
      setMessage('')
      setEmail(user.email || '')
    } catch (error) {
      setStatus({ message: formatFirebaseError(error), isError: true })
    } finally {
      setWorking(false)
      setSubmitting(false)
    }
  }

  return (
    <>
      <div className="hero-blurb">
        <h1>Contact</h1>
        <p>
          Questions about AgriCulture or a crop dossier? Send a note below. Your
          message is saved to Firebase so it can be reviewed later.
        </p>
      </div>

      <section className="contact-panel" aria-labelledby="contact-heading">
        <h2 id="contact-heading">Send a message</h2>
        <form className="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="contact-name">Name</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <label htmlFor="contact-email">Email</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label htmlFor="contact-topic">Topic</label>
          <select
            id="contact-topic"
            name="topic"
            required
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          >
            <option value="">Choose one</option>
            {TOPICS.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>

          <label htmlFor="contact-message">Message</label>
          <textarea
            id="contact-message"
            name="message"
            rows={6}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <button
            type="submit"
            className="btn btn-primary"
            disabled={submitting}
          >
            {submitting ? 'Sending…' : 'Send message'}
          </button>

          <StatusMessage message={status.message} isError={status.isError} />
        </form>

        <aside className="fun-fact">
          <strong>Contact</strong>
          <p>Timothy O Nunaley Jr. · University of Mississippi</p>
        </aside>
      </section>
    </>
  )
}
