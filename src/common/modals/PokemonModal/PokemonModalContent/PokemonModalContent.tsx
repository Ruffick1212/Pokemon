import React from 'react';
import { useNavigate } from 'react-router-dom';

import { Button, ModalProps, PokemonTypes, Spinner, Typography } from '@common';
import { useRequestPokemonByIdQuery } from '@utils/api';
import { useAppSelector, useAppDispatch, addPokemonToUser } from '@redux';
import { addPokemonToCurrentUser } from '../../../../redux/slices/userSlice';

import styles from './PokemonModalContent.module.css';

interface PokemonModalContentProps extends Pick<ModalProps, 'onClose'> {
  pokemonId: Pokemon['id'];
}

export const PokemonModalContent: React.FC<PokemonModalContentProps> = ({ pokemonId, onClose }) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { isAuthenticated } = useAppSelector((state) => state.auth);
  const { currentUser } = useAppSelector((state) => state.user);
  const requestPokemonByIdQuery = useRequestPokemonByIdQuery({ id: pokemonId });


  if (requestPokemonByIdQuery.isLoading || !requestPokemonByIdQuery.data?.data || !currentUser)
    return <Spinner />;

  const pokemon = requestPokemonByIdQuery.data.data;

  const isShowAddButton =
    isAuthenticated &&
    !currentUser.pokemons.some((userPokemon) => pokemonId === userPokemon.id);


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
            
            dispatch(addPokemonToCurrentUser(pokemonData));
            
            dispatch(addPokemonToUser({
              userId: currentUser.id,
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
