import { Link, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import StatusMessage from '../components/StatusMessage'
import { assetUrl } from '../utils/img'

const REGION_CARDS = [
  {
    slug: 'americas',
    name: 'Americas',
    blurb: 'Corn, beans, squash, and tomatoes.',
    image: 'img/region-americas.jpg',
    imageAlt:
      'Rows of tall corn stalks under a hazy sky representing Americas agriculture',
    accent: 'americas',
  },
  {
    slug: 'asia',
    name: 'Asia',
    blurb: 'Rice, soybeans, millet, and tea.',
    image: 'img/region-asia.jpg',
    imageAlt:
      'Bowl of steamed rice with breaded shrimp and vegetable garnish representing Asia',
    accent: 'asia',
  },
  {
    slug: 'europe',
    name: 'Europe',
    blurb: 'Wheat, olives, grapes, and chickpeas.',
    image: 'img/region-europe.jpg',
    imageAlt: 'Rolling hillside farms and vineyards representing Europe',
    accent: 'europe',
  },
  {
    slug: 'africa',
    name: 'Africa',
    blurb: 'Sorghum, yams, pearl millet, and cassava.',
    image: 'img/region-africa.jpg',
    imageAlt:
      'Hands shucking corn in a dried harvest field representing African agriculture',
    accent: 'africa',
  },
]

export default function Home() {
  const { user } = useAuth()
  const location = useLocation()
  const [gateMessage, setGateMessage] = useState('')

  useEffect(() => {
    if (location.state?.authMessage) {
      setGateMessage(location.state.authMessage)
      const panel = document.getElementById('account-panel')
      if (panel) {
        panel.open = true
      }
    }
  }, [location.state])

  function promptSignIn(event) {
    if (user) {
      return
    }
    event.preventDefault()
    setGateMessage('Sign in or create an account to open that page.')
    const panel = document.getElementById('account-panel')
    if (panel) {
      panel.open = true
    }
  }

  return (
    <>
      <section className="hero">
        <svg className="stamp" viewBox="0 0 120 120" aria-hidden="true">
          <defs>
            <path
              id="stamp-circle"
              d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0"
            />
          </defs>
          <circle
            cx="60"
            cy="60"
            r="57"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle
            cx="60"
            cy="60"
            r="31"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
          <text
            fontSize="10"
            fontWeight="700"
            letterSpacing="1"
            fill="currentColor"
          >
            <textPath
              href="#stamp-circle"
              textLength="270"
              lengthAdjust="spacing"
            >
              FIELD NOTES · FOOD IS CULTURE · EST. 2026 ·
            </textPath>
          </text>
          <text
            x="60"
            y="66"
            textAnchor="middle"
            fontSize="18"
            fontWeight="900"
            fill="currentColor"
          >
            A–C
          </text>
        </svg>

        <p className="eyebrow">A culinary atlas</p>
        <h1>
          Food is <span className="highlight">culture.</span>
        </h1>
        <p className="hero-lead">
          Every staple crop carries history, place, and people. Sign in to
          explore Firebase-backed regions, compare staples, and send a Contact
          Us note that is stored in the database.
        </p>

        <div className="hero-actions">
          <Link
            className={`btn btn-primary${user ? '' : ' is-disabled'}`}
            to="/explore"
            aria-disabled={user ? undefined : 'true'}
            onClick={promptSignIn}
          >
            Explore regions
          </Link>
          <Link
            className={`btn btn-ghost${user ? '' : ' is-disabled'}`}
            to="/staples"
            aria-disabled={user ? undefined : 'true'}
            onClick={promptSignIn}
          >
            Compare staples
          </Link>
          <span className="scribble" aria-hidden="true">
            sign in first ↩
          </span>
        </div>

        <StatusMessage message={gateMessage} isError />

        <ul className="hero-stats" aria-label="Site at a glance">
          <li>
            <strong>4</strong> culinary regions
          </li>
          <li>
            <strong>16</strong> staple crops
          </li>
          <li>
            <strong>1</strong> shared table
          </li>
        </ul>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <ul key={copy}>
              {[
                'Corn',
                'Rice',
                'Wheat',
                'Sorghum',
                'Beans',
                'Olives',
                'Cassava',
                'Tea',
                'Squash',
                'Millet',
                'Chickpeas',
                'Yams',
              ].map((name) => (
                <li key={`${copy}-${name}`}>{name}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <section id="regions" aria-labelledby="regions-heading">
        <div className="section-head">
          <h2 id="regions-heading">
            Pick a <span className="highlight">packet</span>
          </h2>
          <p>
            Four culinary regions. Sign in, then open Explore to load the live
            Firestore atlas (or embedded seed if the database is empty).
          </p>
        </div>

        <div className="grid-container">
          {REGION_CARDS.map((region) => (
            <article
              key={region.slug}
              className={`card card--${region.accent}`}
            >
              <Link
                to={`/explore/${region.slug}`}
                className={user ? undefined : 'is-disabled'}
                aria-disabled={user ? undefined : 'true'}
                onClick={promptSignIn}
              >
                <figure className="media-slot">
                  <img src={assetUrl(region.image)} alt={region.imageAlt} />
                </figure>
                <div className="card-content">
                  <h3>{region.name}</h3>
                  <p>{region.blurb}</p>
                  <span className="card-arrow" aria-hidden="true">
                    {user ? 'Open →' : 'Sign in →'}
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <aside className="fun-fact">
        <strong>How to use this app</strong>
        <p>
          Use <em>Sign in</em> (or create an account) in the header. After you
          are signed in, Explore loads region/crop data from Firebase, Staples
          compares yields, and Contact stores your message in Firestore with a
          confirmation id.
        </p>
      </aside>
    </>
  )
}
