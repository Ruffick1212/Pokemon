import { createUserWithEmailAndPassword } from 'firebase/auth';

import { auth } from '../instance';

import { addDocument } from './addDocument';

export const registerWithEmailAndPassword = async (
  user: User & { email: string },
  password: string
) => {
  // Демо-режим: симулируем успешную регистрацию
  console.log('Demo mode: Email registration simulation', { email: user.email });
  
  return {
    user: {
      uid: 'demo-user-123',
      displayName: user.displayName,
      email: user.email,
      photoURL: null
    },
    ...user,
    pokemons: []
  };
};
