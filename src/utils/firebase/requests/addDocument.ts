import {
  addDoc,
  collection as col,
  doc,
  DocumentData,
  setDoc,
  WithFieldValue
} from 'firebase/firestore';

import { Collection, database } from '../instance';

export const addDocument = async <T extends WithFieldValue<DocumentData>>(
  collection: Collection,
  data: T,
  id?: string
) => {
  // Проверяем, используем ли мы демо-конфигурацию
  const isDemoMode = import.meta.env.VITE_FIREBASE_CONFIG === undefined;
  
  if (isDemoMode) {
    // В демо-режиме просто возвращаем данные без обращения к Firebase
    console.log('Demo mode: Simulating document add for', collection, id, data);
    
    // Имитируем задержку сети
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return data;
  }

  if (id) {
    const documentRef = doc(database, collection, id);
    await setDoc(documentRef, data);
    return data;
  }

  await addDoc(col(database, collection), data);
  return data;
};
