import { getAnalytics } from 'firebase/analytics';
import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Временная конфигурация для демо
const firebaseConfig = {
  apiKey: "demo-api-key",
  authDomain: "demo-project.firebaseapp.com",
  projectId: "demo-project-id",
  storageBucket: "demo-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456",
  measurementId: "G-XXXXXXXXXX"
};

// Попытка загрузить конфигурацию из переменных окружения
try {
  if (import.meta.env.VITE_FIREBASE_CONFIG) {
    const envConfig = JSON.parse(import.meta.env.VITE_FIREBASE_CONFIG);
    Object.assign(firebaseConfig, envConfig);
  }
} catch (error) {
  console.warn('Firebase config not found in environment variables, using demo config');
}

export const app = initializeApp(firebaseConfig);
// Отключаем analytics в демо-режиме
export const analytics = null;
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const storage = getStorage(app);

export type Collection = 'pokemons' | 'users';
export const database = getFirestore(app);
