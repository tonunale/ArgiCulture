import { useEffect, useMemo, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import StatusMessage from '../components/StatusMessage'
import staplesFallback from '../data/staples.json'
import { assetUrl } from '../utils/img'
import { formatFirebaseError } from '../firebase/errors'

const REGION_FILTERS = ['all', 'Americas', 'Asia', 'Europe', 'Africa']

/** Staples comparison table loaded from public JSON (external data). */
export default function StaplesPage() {
  const { setWorking, setWorkingMessage } = useAuth()
  const [payload, setPayload] = useState(null)
  const [error, setError] = useState('')
  const [sortKey, setSortKey] = useState('annualYieldMt')
  const [sortAscending, setSortAscending] = useState(false)
  const [regionFilter, setRegionFilter] = useState('all')
  const [selectedName, setSelectedName] = useState('')

  useEffect(() => {
    let cancelled = false
    async function load() {
      setWorking(true)
      setWorkingMessage('Loading staples data…')
      setError('')
      try {
        const response = await fetch(assetUrl('data/staples.json'))
        if (!response.ok) {
          throw new Error(`Could not load staples data (HTTP ${response.status}).`)
        }
        const json = await response.json()
        if (!cancelled) {
          setPayload(json)
        }
      } catch (err) {
        if (!cancelled) {
          setPayload(staplesFallback)
          setError('')
          // Fallback is fine; surface only unexpected failures as soft note
          if (!String(err.message || '').includes('HTTP') && !String(err.message || '').includes('fetch')) {
            setError(formatFirebaseError(err))
          }
        }
      } finally {
        if (!cancelled) {
          setWorking(false)
        }
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [setWorking, setWorkingMessage])

  const rows = useMemo(() => {
    if (!payload?.crops) {
      return []
    }
    const filtered = payload.crops.filter((crop) =>
      regionFilter === 'all' ? true : crop.primaryRegion === regionFilter,
    )
    filtered.sort((a, b) => {
      const left = a[sortKey]
      const right = b[sortKey]
      if (typeof left === 'number' && typeof right === 'number') {
        return sortAscending ? left - right : right - left
      }
      const leftText = String(left).toLowerCase()
      const rightText = String(right).toLowerCase()
      if (leftText < rightText) {
        return sortAscending ? -1 : 1
      }
      if (leftText > rightText) {
        return sortAscending ? 1 : -1
      }
      return 0
    })
    return filtered
  }, [payload, regionFilter, sortKey, sortAscending])

  function toggleSort(key) {
    if (sortKey === key) {
      setSortAscending((value) => !value)
    } else {
      setSortKey(key)
      setSortAscending(key !== 'annualYieldMt')
    }
  }

  return (
    <>
      <div className="hero-blurb">
        <h1>Staples</h1>
        <p>
          {payload?.subtitle ||
            'Compare staple crop yields by culinary region. Filter and sort the table.'}
        </p>
      </div>

      <StatusMessage message={error} isError />

      <section
        className="data-table-container"
        aria-labelledby="staples-heading"
      >
        <div className="section-head">
          <h2 id="staples-heading">
            {payload?.title || 'Global staple production'}
          </h2>
        </div>

        <div className="filter-row" role="group" aria-label="Filter by region">
          {REGION_FILTERS.map((option) => (
            <button
              key={option}
              type="button"
              className={`filter-chip${regionFilter === option ? ' is-active' : ''}`}
              aria-pressed={regionFilter === option}
              onClick={() => setRegionFilter(option)}
            >
              {option === 'all' ? 'All regions' : option}
            </button>
          ))}
        </div>

        {selectedName ? (
          <p className="staples-selection" role="status">
            Selected: {selectedName}
          </p>
        ) : null}

        <div className="table-wrap">
          <table>
            <caption>
              Estimated annual cereal yields by crop and region
            </caption>
            <thead>
              <tr>
                <th scope="col">
                  <button
                    type="button"
                    className={`sort-button${sortKey === 'name' ? ' is-active' : ''}`}
                    aria-pressed={sortKey === 'name'}
                    onClick={() => toggleSort('name')}
                  >
                    Crop{sortKey === 'name' ? (sortAscending ? ' ↑' : ' ↓') : ''}
                  </button>
                </th>
                <th scope="col">
                  <button
                    type="button"
                    className={`sort-button${sortKey === 'primaryRegion' ? ' is-active' : ''}`}
                    aria-pressed={sortKey === 'primaryRegion'}
                    onClick={() => toggleSort('primaryRegion')}
                  >
                    Primary region
                    {sortKey === 'primaryRegion'
                      ? sortAscending
                        ? ' ↑'
                        : ' ↓'
                      : ''}
                  </button>
                </th>
                <th scope="col">
                  <button
                    type="button"
                    className={`sort-button${sortKey === 'annualYieldMt' ? ' is-active' : ''}`}
                    aria-pressed={sortKey === 'annualYieldMt'}
                    onClick={() => toggleSort('annualYieldMt')}
                  >
                    Annual yield (Mt)
                    {sortKey === 'annualYieldMt'
                      ? sortAscending
                        ? ' ↑'
                        : ' ↓'
                      : ''}
                  </button>
                </th>
                <th scope="col">Growth cycle</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr
                  key={row.name}
                  className={selectedName === row.name ? 'is-selected' : ''}
                  onClick={() => setSelectedName(row.name)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      setSelectedName(row.name)
                    }
                  }}
                  tabIndex={0}
                  aria-label={`Select ${row.name}`}
                >
                  <th scope="row">{row.name}</th>
                  <td>{row.primaryRegion}</td>
                  <td>
                    <div className="bar-cell">
                      <span
                        className="bar"
                        style={{ '--w': `${row.barPercent}%` }}
                      />
                      <span className="num">
                        {Number(row.annualYieldMt).toLocaleString('en-US')}
                      </span>
                    </div>
                  </td>
                  <td>{row.growthCycle}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  )
}
