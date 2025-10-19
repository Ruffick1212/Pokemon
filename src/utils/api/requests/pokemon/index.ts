import { AxiosRequestConfig } from 'axios';

import { api } from '../../instance';
import { getDemoPokemonList } from '../../../demo/pokemonData';

interface RequestPokemonParams {
  params: { limit: number; offset: number };
  config?: AxiosRequestConfig;
}

export const requestPokemons = ({ params, config }: RequestPokemonParams) => {
  // Демо-режим: возвращаем мок-данные
  const demoData = getDemoPokemonList(params.limit, params.offset);
  
  return Promise.resolve({
    data: demoData,
    status: 200,
    statusText: 'OK',
    headers: {},
    config: {} as any
  });
};
