import React from 'react';
import { Link } from 'react-router-dom';

import { Button, Divider, ThemeButton, Typography, UserCard } from '@common';
import { ROUTES } from '@utils/constants';
import { useLogoutMutation } from '@utils/firebase';
import { useAppSelector, useAppDispatch, logout, clearUser, selectCurrentUser } from '@redux';

import { Burger } from '../Burger/Burger';

import styles from './MobileMenu.module.css';

export const MobileMenu = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectCurrentUser);

  const logoutMutation = useLogoutMutation();
  const [isActive, setIsActive] = React.useState(false);

  // Добавляем отладочную информацию
  React.useEffect(() => {
    console.log('MobileMenu user:', user);
  }, [user]);

  // Убираем ранний return - показываем меню всегда

  return (
    <div className={styles.mobile_header_container}>
      <div className={styles.mobile_header}>
        <Typography variant='title'>Pokemon</Typography>
        <div className={styles.menu_container}>
          <ThemeButton />
          <Burger isActive={isActive} onClick={() => setIsActive(!isActive)} />
        </div>
      </div>

      {isActive && (
        <div className={styles.navmenu}>
          {user && <UserCard user={user} />}
          <Divider title='NAVIGATION' />
          <nav>
            <ul aria-hidden onClick={() => setIsActive(false)} className={styles.navigation}>
              <li>
                <Typography variant='title-regular'>
                  <Link to={ROUTES.POKEMONS}>Pokemons</Link>
                </Typography>
              </li>
              {user && (
                <>
                  <li>
                    <Typography variant='title-regular'>
                      <Link to={ROUTES.PROFILE}>Profile</Link>
                    </Typography>
                  </li>
                  <li>
                    <Typography variant='title-regular'>
                      <Link to={ROUTES.SETTINGS}>Settings</Link>
                    </Typography>
                  </li>
                </>
              )}
              <li>
                <Typography variant='title-regular'>
                  <Link to={ROUTES.USERS}>Users</Link>
                </Typography>
              </li>
            </ul>
          </nav>

          <Button
            onClick={() => {
              logoutMutation.mutate({});
              dispatch(logout());
              dispatch(clearUser());
            }}
          >
            LOGOUT
          </Button>
        </div>
      )}
    </div>
  );
};
