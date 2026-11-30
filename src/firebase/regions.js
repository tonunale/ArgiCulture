import { collection, getDocs } from 'firebase/firestore'
import { db } from './app'
import seedPayload from '../data/regions-seed.json'

const REGIONS_COLLECTION = 'regions'

function normalizeRegions(regions) {
  return regions
    .map((region) => ({
      id: region.id,
      name: region.name,
      summary: region.summary,
      image: region.image,
      imageAlt: region.imageAlt,
      crops: Array.isArray(region.crops) ? region.crops : [],
    }))
    .sort((a, b) => a.name.localeCompare(b.name))
}

/** Local seed used when Firestore is empty or unreachable. */
export function getEmbeddedRegions() {
  return normalizeRegions(seedPayload.regions)
}

/**
 * Two-step data load: try Firestore first, fall back to embedded seed.
 * Requires a signed-in user (Firestore rules).
 */
export async function fetchRegionsFromFirebase() {
  const snapshot = await getDocs(collection(db, REGIONS_COLLECTION))

  if (snapshot.empty) {
    return getEmbeddedRegions()
  }

  const regions = []
  snapshot.forEach((docSnap) => {
    const data = docSnap.data()
    regions.push({
      id: data.id || docSnap.id,
      name: data.name,
      summary: data.summary,
      image: data.image,
      imageAlt: data.imageAlt,
      crops: Array.isArray(data.crops) ? data.crops : [],
    })
  })

  return normalizeRegions(regions)
}
