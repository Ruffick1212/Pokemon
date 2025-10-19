import { signInWithEmailAndPassword } from 'firebase/auth';

import { auth } from '../instance';

export const logInWithEmailAndPassword = async (email: string, password: string) => {
  // Демо-режим: симулируем успешную авторизацию
  console.log('Demo mode: Email login simulation', { email });
  
  return {
    user: {
      uid: 'demo-user-123',
      displayName: 'Demo User',
      email: email,
      photoURL: null
    }
  };
};
