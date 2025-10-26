import React, { useEffect } from 'react';
import { UserCard } from '@common';
import { useAppSelector, useAppDispatch, setUsers, selectCurrentUser } from '../../redux';
import { getDemoUsers } from '../../utils/demo/usersData';

import styles from './UsersPage.module.css';

export const UsersPage = () => {
  const dispatch = useAppDispatch();
  const { users, isLoading } = useAppSelector((state) => state.users);
  const currentUser = useAppSelector(selectCurrentUser);

  useEffect(() => {
    const demoUsers = getDemoUsers();
    
    if (currentUser) {
      const convertedUser = {
        uid: currentUser.id,
        displayName: currentUser.name,
        email: currentUser.email,
        phoneNumber: currentUser.phoneNumber || null,
        photoURL: currentUser.photoURL || null,
        pokemons: currentUser.pokemons
      };
      const allUsers = [convertedUser, ...demoUsers];
      dispatch(setUsers(allUsers));
    } else {
      dispatch(setUsers(demoUsers));
    }
  }, [dispatch, currentUser]);


  if (isLoading) {
    return (
      <div className='page'>
        <div className={styles.loading}>Загрузка пользователей...</div>
      </div>
    );
  }

  return (
    <div className='page'>
      <h1 className={styles.title}>Пользователи</h1>
      <div className={styles.users}>
            {users.map((user: any, index: number) => (
              <UserCard 
                key={user.id || `user-${index}`} 
                user={user}
              />
            ))}
      </div>
    </div>
  );
};
