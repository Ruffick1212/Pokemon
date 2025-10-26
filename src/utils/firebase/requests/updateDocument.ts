import { doc, DocumentData, updateDoc, WithFieldValue } from 'firebase/firestore';

import { Collection, database } from '../instance';

export const updateDocument = async <T extends WithFieldValue<DocumentData>>(
  collection: Collection,
  data: T,
  id: string
) => {
  const isDemoMode = import.meta.env.VITE_FIREBASE_CONFIG === undefined;
  
  if (isDemoMode) {
    console.log('Demo mode: Simulating document update for', collection, id, data);
    
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return data;
  }

  if (!database) {
    throw new Error('Database not initialized');
  }

  const documentRef = doc(database, collection, id);
  await updateDoc(documentRef, data);
  return data;
};
