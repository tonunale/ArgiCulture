import { Link } from 'react-router-dom'
import { useRegionsData } from '../hooks/useRegionsData'
import StatusMessage from '../components/StatusMessage'
import { assetUrl } from '../utils/img'

/** Lists culinary regions loaded from Firestore (two-step data). */
export default function ExplorePage() {
  const { regions, error, loaded, source } = useRegionsData()

  return (
    <>
      <div className="hero-blurb">
        <h1>Explore regions</h1>
        <p>
          Live atlas data from Firebase. Choose a region packet to open its
          staple crops.
        </p>
      </div>

      <StatusMessage message={error} isError />

      {loaded && !error ? (
        <p className="explore-status is-success" role="status">
          Loaded {regions.length} regions from{' '}
          {source === 'firebase' ? 'Firestore' : 'embedded seed (fallback)'}.
        </p>
      ) : null}

      <div className="grid-container">
        {regions.map((region) => (
          <article key={region.id} className={`card card--${region.id}`}>
            <Link to={`/explore/${region.id}`}>
              <figure className="media-slot">
                <img src={assetUrl(region.image)} alt={region.imageAlt} />
              </figure>
              <div className="card-content">
                <h3>{region.name}</h3>
                <p>{region.summary}</p>
                <span className="card-arrow" aria-hidden="true">
                  Open →
                </span>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </>
  )
}
