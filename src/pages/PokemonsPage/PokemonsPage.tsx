import React from 'react';

import { Pagination, PokemonModal, Spinner } from '@common';
import { useRequestPokemonInfiniteQuery, useRequestPokemonByIdQuery } from '@utils/api';
import { KEYS } from '@utils/constants';
import { getPokemonId } from '@utils/helpers';
import { useAppSelector, useAppDispatch, setTotalItems, selectPaginationInfo } from '../../redux';

import styles from './PokemonsPage.module.css';

// Компонент для отображения покемона с картинкой
const PokemonCard: React.FC<{ pokemonId: number; pokemonName: string }> = React.memo(({ pokemonId, pokemonName }) => {
  const { data: pokemonData, isLoading } = useRequestPokemonByIdQuery({ id: pokemonId });
  
  if (isLoading || !pokemonData?.data) {
    return (
      <div className={styles.pokemon}>
        <div className={styles.pokemon_name}>{pokemonName}</div>
        <div className={styles.pokemon_number}>{getPokemonId(pokemonId)}</div>
      </div>
    );
  }

  return (
    <div className={styles.pokemon}>
      <div className={styles.pokemon_image_container}>
        <img 
          src={pokemonData.data.sprites.front_default || ''} 
          alt={pokemonName}
          className={styles.pokemon_image}
        />
      </div>
      <div className={styles.pokemon_info}>
        <div className={styles.pokemon_name}>{pokemonName}</div>
        <div className={styles.pokemon_number}>{getPokemonId(pokemonId)}</div>
      </div>
    </div>
  );
});

export const PokemonsPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { currentPage, itemsPerPage } = useAppSelector(selectPaginationInfo);
  const [selectedPokemonId, setSelectedPokemonId] = React.useState<Pokemon['id'] | null>(null);
  
  const offset = (currentPage - 1) * itemsPerPage;
  const { data, isLoading } = useRequestPokemonInfiniteQuery();

  React.useEffect(() => {
    if (data?.pages?.[0]?.data?.count) {
      dispatch(setTotalItems(data.pages[0].data.count));
    }
  }, [data, dispatch]);

  // Мемоизируем вычисление покемонов
  const pokemons = React.useMemo(() => {
    if (!data) return [];
    return data.pages.reduce(
      (pokemons: NamedAPIResource[], { data }) => [...pokemons, ...data.results],
      []
    );
  }, [data]);

  // Мемоизируем обработчики событий
  const handlePokemonClick = React.useCallback((id: number) => {
    setSelectedPokemonId(id);
  }, []);

  const handleKeyDown = React.useCallback((event: React.KeyboardEvent, id: number) => {
    if (event.key === KEYS.ENTER) {
      setSelectedPokemonId(id);
    }
  }, []);

  if (isLoading || !data) return <Spinner />;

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
              onKeyDown={(event) => handleKeyDown(event, id)}
              onClick={() => handlePokemonClick(id)}
            >
              <PokemonCard pokemonId={id} pokemonName={pokemon.name} />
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
