import classnames from 'classnames';

import { Button, PokemonShortCard, Spinner, Typography, UserCard } from '@common';
import { useAppSelector, useAppDispatch, logout, RootState } from '../../redux';
import { useLogoutMutation } from '@utils/firebase';

import styles from './ProfilePage.module.css';

export const ProfilePage = () => {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state: RootState) => state.session);
  const logoutMutation = useLogoutMutation();

  if (!user) return <Spinner />;

  return (
    <div className={classnames('page', styles.profile_container)}>
      <UserCard user={user} />
      <div>
        <Typography variant='title'>Team</Typography>
        <div className={styles.team}>
          {user.pokemons.map((pokemon: any) => (
            <PokemonShortCard key={pokemon.id} name={pokemon.name} />
          ))}
        </div>
      </div>
      <Button
        onClick={() => {
          logoutMutation.mutate({});
          dispatch(logout());
        }}
      >
        LOGOUT
      </Button>
    </div>
  );
};
