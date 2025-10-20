import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface UserPokemon {
  id: number;
  name: string;
  image: string | null;
}

export interface UserPokemonsState {
  pokemons: UserPokemon[];
  isLoading: boolean;
}

const initialState: UserPokemonsState = {
  pokemons: [],
  isLoading: false
};

export const userPokemonsSlice = createSlice({
  name: 'userPokemons',
  initialState,
  reducers: {
    setPokemons: (state, action: PayloadAction<UserPokemon[]>) => {
      state.pokemons = action.payload;
    },
    addPokemon: (state, action: PayloadAction<UserPokemon>) => {
      const existingPokemon = state.pokemons.find(p => p.id === action.payload.id);
      if (!existingPokemon) {
        state.pokemons.push(action.payload);
      }
    },
    removePokemon: (state, action: PayloadAction<number>) => {
      state.pokemons = state.pokemons.filter(p => p.id !== action.payload);
    },
    setPokemonsLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    clearPokemons: (state) => {
      state.pokemons = [];
      state.isLoading = false;
    }
  }
});

export const { 
  setPokemons, 
  addPokemon, 
  removePokemon, 
  setPokemonsLoading, 
  clearPokemons 
} = userPokemonsSlice.actions;
export default userPokemonsSlice.reducer;
