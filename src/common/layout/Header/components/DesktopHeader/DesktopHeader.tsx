import { Link } from 'react-router-dom';

import { Button, ThemeButton, Typography } from '@common';
import { ROUTES } from '@utils/constants';
import { useLogoutMutation } from '@utils/firebase';
import { useAppSelector, useAppDispatch, logout, clearUser, selectCurrentUser } from '@redux';

import styles from './DesktopHeader.module.css';

export const DesktopHeader = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectCurrentUser);

  const logoutMutation = useLogoutMutation();

  return (
    <div className={styles.desktop_header_container}>
      <div className={styles.desktop_header}>
        <div className={styles.menu_container}>
          <Typography variant='title'>Pokemon</Typography>
          <nav>
            <ul className={styles.navigation}>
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
        </div>

        <div className={styles.menu_container}>
          <ThemeButton />
          {user && user.photoURL && (
            <Link to={ROUTES.PROFILE}>
              <img src={user.photoURL} alt='photoURL' />
            </Link>
          )}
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
      </div>
    </div>
  );
};
