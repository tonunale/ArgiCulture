import { Link, Navigate, useParams } from 'react-router-dom'
import { useRegionsData } from '../hooks/useRegionsData'
import StatusMessage from '../components/StatusMessage'
import { assetUrl } from '../utils/img'

export default function RegionPage() {
  const { regionId } = useParams()
  const { regions, error, loaded } = useRegionsData()
  const region = regions.find((item) => item.id === regionId)

  if (loaded && !error && !region) {
    return <Navigate to="/explore" replace />
  }

  return (
    <>
      <StatusMessage message={error} isError />

      {region ? (
        <>
          <div className="hero-blurb">
            <p>
              <Link className="back-link" to="/explore">
                ← Back to Explore
              </Link>
            </p>
            <h1>{region.name} Staple Crops</h1>
            <p>{region.summary}</p>
          </div>

          <figure className="media-slot hero-media">
            <img src={assetUrl(region.image)} alt={region.imageAlt} />
          </figure>

          <section aria-labelledby="crops-heading">
            <h2 id="crops-heading" className="section-title">
              Staple crops
            </h2>
            <div className="grid-container">
              {region.crops.map((crop) => (
                <article className="card" key={crop.id}>
                  <Link to={`/explore/${region.id}/crops/${crop.id}`}>
                    <figure className="media-slot">
                      <img src={assetUrl(crop.image)} alt={crop.imageAlt} />
                    </figure>
                    <div className="card-content">
                      <h3>{crop.name}</h3>
                      <p>{crop.teaser}</p>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </section>
        </>
      ) : null}
    </>
  )
}
