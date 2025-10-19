import { signOut } from 'firebase/auth';

import { auth } from '../instance';

export const logout = () => {
  // Демо-режим: симулируем выход
  console.log('Demo mode: Logout simulation');
  return Promise.resolve();
};
