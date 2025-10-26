import { getAnalytics } from 'firebase/analytics';
import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "demo-api-key",
  authDomain: "demo-project.firebaseapp.com",
  projectId: "demo-project-id",
  storageBucket: "demo-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456",
  measurementId: "G-XXXXXXXXXX"
};

try {
  if (import.meta.env.VITE_FIREBASE_CONFIG) {
    const envConfig = JSON.parse(import.meta.env.VITE_FIREBASE_CONFIG);
    Object.assign(firebaseConfig, envConfig);
  }
} catch (error) {
  console.warn('Firebase config not found in environment variables, using demo config');
}

const isDemoMode = import.meta.env.VITE_FIREBASE_CONFIG === undefined;

export const app = initializeApp(firebaseConfig);
export const analytics = null;

export const auth = isDemoMode ? null : getAuth(app);
export const googleProvider = isDemoMode ? null : new GoogleAuthProvider();
export const storage = isDemoMode ? null : getStorage(app);

export type Collection = 'pokemons' | 'users';
export const database = isDemoMode ? null : getFirestore(app);
