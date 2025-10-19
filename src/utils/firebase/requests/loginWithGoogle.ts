import { signInWithPopup } from 'firebase/auth';

import { getUserFieldsFromFireBase } from '@utils/helpers';

import { auth, googleProvider } from '../instance';

import { addDocument } from './addDocument';
import { checkDocumentExist } from './checkDocumentExist';

export const loginWithGoogle = async () => {
  // Демо-режим: симулируем успешную авторизацию
  console.log('Demo mode: Google login simulation');
  
  // Возвращаем мок-объект пользователя
  return {
    user: {
      uid: 'demo-user-123',
      displayName: 'Demo User',
      email: 'demo@example.com',
      photoURL: null
    }
  };
};
