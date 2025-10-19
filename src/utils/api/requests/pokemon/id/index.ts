import { AxiosRequestConfig } from 'axios';

import { api } from '../../../instance';
import { getDemoPokemonById } from '../../../../demo/pokemonData';

interface RequestPokemonParams {
  params: { id: number };
  config?: AxiosRequestConfig;
}

export const requestPokemonById = ({ params, config }: RequestPokemonParams) => {
  // Демо-режим: возвращаем мок-данные
  const demoPokemon = getDemoPokemonById(params.id);
  
  if (demoPokemon) {
    return Promise.resolve({
      data: demoPokemon,
      status: 200,
      statusText: 'OK',
      headers: {},
      config: {} as any
    });
  }
  
  // Если покемон не найден в демо-данных, возвращаем ошибку
  return Promise.reject(new Error('Pokemon not found in demo data'));
};
