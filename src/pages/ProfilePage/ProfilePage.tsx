import classnames from 'classnames';
import React from 'react';

import { Button, PokemonShortCard, Spinner, Typography, UserCard } from '@common';
import { useAppSelector, useAppDispatch, logout, clearUser, selectCurrentUser } from '../../redux';
import { useLogoutMutation } from '@utils/firebase';

import styles from './ProfilePage.module.css';

export const ProfilePage = React.memo(() => {
  const dispatch = useAppDispatch();
  const currentUser = useAppSelector(selectCurrentUser);
  const logoutMutation = useLogoutMutation();

  const handleLogout = React.useCallback(() => {
    logoutMutation.mutate({});
    dispatch(logout());
    dispatch(clearUser());
  }, [logoutMutation, dispatch]);

  if (!currentUser) return <Spinner />;

  return (
    <div className={classnames('page', styles.profile_container)}>
      <UserCard user={currentUser} />
      <div>
        <Typography variant='title'>Team</Typography>
        <div className={styles.team}>
          {currentUser.pokemons.map((pokemon: any) => (
            <PokemonShortCard key={pokemon.id} name={pokemon.name} />
          ))}
        </div>
      </div>
      <Button onClick={handleLogout}>
        LOGOUT
      </Button>
    </div>
  );
});
