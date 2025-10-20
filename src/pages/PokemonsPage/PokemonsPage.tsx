import React from 'react';

import { Pagination, PokemonModal, Spinner } from '@common';
import { useRequestPokemonInfiniteQuery } from '@utils/api';
import { KEYS } from '@utils/constants';
import { getPokemonId } from '@utils/helpers';
import { useAppSelector, useAppDispatch, setTotalItems, RootState } from '../../redux';

import styles from './PokemonsPage.module.css';

export const PokemonsPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { currentPage, itemsPerPage } = useAppSelector((state: RootState) => state.pagination);
  const [selectedPokemonId, setSelectedPokemonId] = React.useState<Pokemon['id'] | null>(null);
  
  const offset = (currentPage - 1) * itemsPerPage;
  const { data, isLoading } = useRequestPokemonInfiniteQuery();

  React.useEffect(() => {
    if (data?.pages?.[0]?.data?.count) {
      dispatch(setTotalItems(data.pages[0].data.count));
    }
  }, [data, dispatch]);

  if (isLoading || !data) return <Spinner />;

  const pokemons = data.pages.reduce(
    (pokemons: NamedAPIResource[], { data }) => [...pokemons, ...data.results],
    []
  );

  return (
    <div className='page'>
      <div className={styles.pokemons_container}>
        {pokemons.map((pokemon: any, index: number) => {
          const id = offset + index + 1;

          return (
            <div
              key={id}
              className='card'
              role='button'
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === KEYS.ENTER) setSelectedPokemonId(id);
              }}
              onClick={() => setSelectedPokemonId(id)}
            >
              <div className={styles.pokemon}>
                <div className={styles.pokemon_name}>{pokemon.name}</div>
                <div className={styles.pokemon_number}>{getPokemonId(id)}</div>
              </div>
            </div>
          );
        })}
      </div>

      <Pagination />

      <PokemonModal
        isShowing={!!selectedPokemonId}
        pokemonId={selectedPokemonId}
        onClose={() => setSelectedPokemonId(null)}
      />
    </div>
  );
};
