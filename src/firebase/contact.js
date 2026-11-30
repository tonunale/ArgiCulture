import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
import { db } from './app'

const CONTACT_COLLECTION = 'contactMessages'

/** Save a Contact Us message for the signed-in user. */
export async function saveContactMessage(formValues, user) {
  const docRef = await addDoc(collection(db, CONTACT_COLLECTION), {
    name: formValues.name,
    email: formValues.email,
    topic: formValues.topic,
    message: formValues.message,
    userId: user.uid,
    userEmail: user.email || '',
    createdAt: serverTimestamp(),
  })
  return docRef
}
