import React from 'react';
import { User } from '../../../redux/slices/userSlice';

import styles from './UserCard.module.css';

interface UserCardProps {
  user: User;
}

export const UserCard: React.FC<UserCardProps> = ({ 
  user
}) => {
  return (
    <div className={styles.userCard}>
      <div className={styles.userInfo}>
        <div className={styles.avatar}>
          {user.photoURL ? (
            <img src={user.photoURL} alt={user.name} />
          ) : (
            <div className={styles.defaultAvatar}>
              {user.name?.charAt(0).toUpperCase() || 'U'}
            </div>
          )}
        </div>
        <div className={styles.userDetails}>
          <h3 className={styles.userName}>{user.name}</h3>
          <p className={styles.userEmail}>{user.email}</p>
          {user.phoneNumber && (
            <p className={styles.userPhone}>{user.phoneNumber}</p>
          )}
        </div>
      </div>
      
      <div className={styles.pokemonsSection}>
        <h4 className={styles.pokemonsTitle}>
          Покемоны ({user.pokemons?.length || 0})
        </h4>
        <div className={styles.pokemonsGrid}>
          {user.pokemons?.map((pokemon) => (
            <div key={pokemon.id} className={styles.pokemonCard}>
              <img 
                src={pokemon.image || ''} 
                alt={pokemon.name}
                className={styles.pokemonImage}
              />
              <span className={styles.pokemonName}>{pokemon.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};