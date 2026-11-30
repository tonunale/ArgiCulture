/** Map Firebase error codes to readable messages for the UI. */
export function formatFirebaseError(error) {
  if (!error) {
    return 'Something went wrong. Please try again.'
  }

  const messagesByCode = {
    'auth/invalid-email': 'That email address is not valid.',
    'auth/user-disabled': 'This account has been disabled.',
    'auth/user-not-found': 'No account was found for that email.',
    'auth/wrong-password': 'Incorrect password. Try again.',
    'auth/invalid-credential': 'Incorrect email or password.',
    'auth/email-already-in-use': 'An account already exists for that email.',
    'auth/weak-password': 'Password must be at least 6 characters.',
    'auth/requires-recent-login':
      'For security, sign out and sign in again before changing your password.',
    'auth/too-many-requests': 'Too many attempts. Wait a moment and try again.',
    'permission-denied': 'Permission denied. Sign in and try again.',
    unavailable: 'The service is temporarily unavailable. Try again shortly.',
  }

  if (messagesByCode[error.code]) {
    return messagesByCode[error.code]
  }

  const rawMessage = error.message || ''
  if (rawMessage.toLowerCase().includes('failed to fetch')) {
    return 'Could not reach the server. Check your connection and try again.'
  }

  return rawMessage || 'Something went wrong. Please try again.'
}
