import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'


const firebaseConfig = {
  apiKey: 'AIzaSyDv6pd3UbyvHtO4EBv40cBJq0NCw3WXNYw',
  authDomain: 'examen-angel-anes-react.firebaseapp.com',
  projectId: 'examen-angel-anes-react',
  storageBucket: 'examen-angel-anes-react.firebasestorage.app',
  messagingSenderId: '319165489236',
  appId: '1:319165489236:web:9fc14bac6dd11d1acbcdc1',
}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const db = getFirestore(app)
export const storage = getStorage(app)