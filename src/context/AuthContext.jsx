import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updatePassword,
} from 'firebase/auth'
import { auth } from '../firebase/app'
import { formatFirebaseError } from '../firebase/errors'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [authReady, setAuthReady] = useState(false)
  const [working, setWorking] = useState(false)
  const [workingMessage, setWorkingMessage] = useState('Working…')

  useEffect(() => {
    setWorking(true)
    setWorkingMessage('Checking sign-in…')
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser)
      setAuthReady(true)
      setWorking(false)
    })
    return unsubscribe
  }, [])

  const runAuthAction = useCallback(async (message, action) => {
    setWorking(true)
    setWorkingMessage(message)
    try {
      const result = await action()
      setWorking(false)
      return { ok: true, result }
    } catch (error) {
      setWorking(false)
      return { ok: false, error: formatFirebaseError(error) }
    }
  }, [])

  const signIn = useCallback(
    (email, password) =>
      runAuthAction('Signing you in…', () =>
        signInWithEmailAndPassword(auth, email, password),
      ),
    [runAuthAction],
  )

  const signUp = useCallback(
    (email, password) =>
      runAuthAction('Creating your account…', () =>
        createUserWithEmailAndPassword(auth, email, password),
      ),
    [runAuthAction],
  )

  const logOut = useCallback(
    () => runAuthAction('Signing out…', () => signOut(auth)),
    [runAuthAction],
  )

  const changePassword = useCallback(
    async (newPassword) => {
      const current = auth.currentUser
      if (!current) {
        return {
          ok: false,
          error: 'Sign in before changing your password.',
        }
      }
      return runAuthAction('Updating password…', () =>
        updatePassword(current, newPassword),
      )
    },
    [runAuthAction],
  )

  const value = useMemo(
    () => ({
      user,
      authReady,
      working,
      workingMessage,
      signIn,
      signUp,
      logOut,
      changePassword,
      setWorking,
      setWorkingMessage,
    }),
    [
      user,
      authReady,
      working,
      workingMessage,
      signIn,
      signUp,
      logOut,
      changePassword,
    ],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
