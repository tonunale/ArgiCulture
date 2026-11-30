import { useCallback, useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import {
  fetchRegionsFromFirebase,
  getEmbeddedRegions,
} from '../firebase/regions'
import { formatFirebaseError } from '../firebase/errors'

/**
 * Loads culinary region/crop catalog from Firestore when signed in.
 * Falls back to embedded seed on empty DB or network failure.
 */
export function useRegionsData() {
  const { user, setWorking, setWorkingMessage } = useAuth()
  const [regions, setRegions] = useState([])
  const [error, setError] = useState('')
  const [loaded, setLoaded] = useState(false)
  const [source, setSource] = useState('')

  const reload = useCallback(async () => {
    if (!user) {
      setRegions([])
      setLoaded(false)
      setError('')
      setSource('')
      return
    }

    setWorking(true)
    setWorkingMessage('Loading atlas data…')
    setError('')

    try {
      const data = await fetchRegionsFromFirebase()
      setRegions(data)
      setSource('firebase')
      setLoaded(true)
    } catch (err) {
      const message = (err?.message || '').toLowerCase()
      if (message.includes('failed to fetch') || message.includes('network')) {
        setRegions(getEmbeddedRegions())
        setSource('embedded')
        setLoaded(true)
        setError('')
      } else {
        setError(formatFirebaseError(err))
        setRegions([])
        setLoaded(true)
      }
    } finally {
      setWorking(false)
    }
  }, [user, setWorking, setWorkingMessage])

  useEffect(() => {
    reload()
  }, [reload])

  return { regions, error, loaded, source, reload }
}
