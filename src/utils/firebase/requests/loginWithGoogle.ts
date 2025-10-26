import { signInWithPopup } from 'firebase/auth';

import { getUserFieldsFromFireBase } from '@utils/helpers';

import { auth, googleProvider } from '../instance';

import { addDocument } from './addDocument';
import { checkDocumentExist } from './checkDocumentExist';

export const loginWithGoogle = async () => {
  console.log('Demo mode: Google login simulation');
  
  return {
    user: {
      uid: 'demo-user-123',
      displayName: 'Demo User',
      email: 'demo@example.com',
      photoURL: null
    }
  };
};
