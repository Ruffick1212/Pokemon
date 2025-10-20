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
    // Загружаем демо-данные пользователей
    const demoUsers = getDemoUsers();
    
    // Добавляем текущего пользователя в список, если он есть
    if (currentUser) {
      const allUsers = [currentUser, ...demoUsers];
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
            {users.map((user: any) => (
              <UserCard 
                key={user.id} 
                user={user}
              />
            ))}
      </div>
    </div>
  );
};
