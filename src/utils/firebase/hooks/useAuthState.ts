import { onAuthStateChanged } from 'firebase/auth';
import { collection, onSnapshot, query, where } from 'firebase/firestore';
import React from 'react';

import { usePromise } from '@utils/hooks';

import { auth, database } from '../instance';

export const useAuthState = () => {
  const { isLoading, setIsLoading, isError, setError, error, setData, data } = usePromise<User>();

  React.useEffect(() => {
    // Демо-режим: симулируем отсутствие пользователя
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return { data, isLoading, isError, error };
};
