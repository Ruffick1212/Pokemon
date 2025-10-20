import React from 'react';
import { useNavigate } from 'react-router-dom';

import { Button, ModalProps, PokemonTypes, Spinner, Typography } from '@common';
import { useRequestPokemonByIdQuery } from '@utils/api';
import { useAppSelector, useAppDispatch, addPokemonToUser, addPokemonToCurrentUser } from '../../../../redux';

import styles from './PokemonModalContent.module.css';

interface PokemonModalContentProps extends Pick<ModalProps, 'onClose'> {
  pokemonId: Pokemon['id'];
}

export const PokemonModalContent: React.FC<PokemonModalContentProps> = ({ pokemonId, onClose }) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { isLoginIn, user } = useAppSelector((state) => state.session);
  const requestPokemonByIdQuery = useRequestPokemonByIdQuery({ id: pokemonId });

  if (requestPokemonByIdQuery.isLoading || !requestPokemonByIdQuery.data?.data || !user)
    return <Spinner />;

  const isShowAddButton =
    isLoginIn &&
    !user.pokemons.some((pokemon) => pokemonId === pokemon.id);

  const pokemon = requestPokemonByIdQuery.data.data;

  return (
    <div className={styles.pokemon_modal}>
      <Typography variant='title'>{pokemon.name}</Typography>
      <div className={styles.pokemon_image}>
        <img src={pokemon.sprites.front_default ?? ''} alt={pokemon.name} />
      </div>

      <PokemonTypes types={pokemon.types} />

      {isShowAddButton && (
        <Button
          onClick={() => {
            const pokemonData = {
              id: pokemon.id,
              name: pokemon.name,
              image: pokemon.sprites.front_default
            };
            
            // Обновляем текущего пользователя в session
            dispatch(addPokemonToCurrentUser(pokemonData));
            
            // Обновляем пользователя в списке users
            dispatch(addPokemonToUser({
              userId: user.uid,
              pokemon: pokemonData
            }));
            
            onClose();
          }}
        >
          ADD TO TEAM
        </Button>
      )}
      <div className={styles.button_container}>
        <Button variant='outlined' onClick={() => navigate(`/pokemon/${pokemonId}`)}>
          OPEN
        </Button>
        <Button onClick={onClose} loading={requestPokemonByIdQuery.isLoading}>
          CLOSE
        </Button>
      </div>
    </div>
  );
};
