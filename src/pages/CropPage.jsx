import { Link, Navigate, useParams } from 'react-router-dom'
import { useState } from 'react'
import { useRegionsData } from '../hooks/useRegionsData'
import StatusMessage from '../components/StatusMessage'
import { assetUrl } from '../utils/img'

const RESEARCH_KEY = 'agricultureResearchList'

function loadSavedIds() {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(RESEARCH_KEY) || '[]')
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === 'string') : []
  } catch {
    return []
  }
}

export default function CropPage() {
  const { regionId, cropId } = useParams()
  const { regions, error, loaded } = useRegionsData()
  const region = regions.find((item) => item.id === regionId)
  const crop = region?.crops?.find((item) => item.id === cropId)
  const [saved, setSaved] = useState(() => loadSavedIds().includes(cropId))
  const [note, setNote] = useState('')

  if (loaded && !error && (!region || !crop)) {
    return <Navigate to="/explore" replace />
  }

  function handleSave() {
    const ids = loadSavedIds()
    if (!ids.includes(cropId)) {
      ids.push(cropId)
      window.localStorage.setItem(RESEARCH_KEY, JSON.stringify(ids))
    }
    setSaved(true)
    setNote(`Saved ${crop.name} to your research list on this device.`)
  }

  return (
    <>
      <StatusMessage message={error} isError />

      {crop && region ? (
        <>
          <p>
            <Link className="back-link" to={`/explore/${region.id}`}>
              ← Back to {region.name}
            </Link>
          </p>

          <figure className="media-slot interactive-mockup">
            <img src={assetUrl(crop.image)} alt={crop.imageAlt} />
            <figcaption>{crop.name}</figcaption>
          </figure>

          <section>
            <h1>
              {crop.name}
              {crop.scientificName ? ` (${crop.scientificName})` : ''}
            </h1>
            <div className="crop-facts">
              <p>
                <strong>First Cultivated:</strong> {crop.firstCultivated}
              </p>
              <p>
                <strong>Optimal Climate:</strong> {crop.optimalClimate}
              </p>
              <p>
                <strong>Water Requirement:</strong> {crop.waterRequirement}
              </p>
            </div>
            <p>{crop.description}</p>

            <aside className="fun-fact">
              <strong>Quick fact</strong>
              {crop.quickFact}
            </aside>

            <div className="crop-actions">
              <button type="button" className="btn-save" onClick={handleSave}>
                {saved ? 'Saved ✓' : 'Save to Research'}
              </button>
              <button
                type="button"
                className="btn-recipes"
                onClick={() =>
                  setNote(`Recipe ideas for ${crop.name} coming soon.`)
                }
              >
                View Recipes
              </button>
            </div>
            <StatusMessage message={note} />
          </section>
        </>
      ) : null}
    </>
  )
}
