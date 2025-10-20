import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface UserPokemon {
  id: number;
  name: string;
  image: string | null;
}

export interface User {
  uid: string;
  displayName: string;
  email: string;
  phoneNumber: string | null;
  photoURL: string | null;
  pokemons: UserPokemon[];
}

export interface UsersState {
  users: User[];
  isLoading: boolean;
  error: string | null;
}

const initialState: UsersState = {
  users: [],
  isLoading: false,
  error: null
};

export const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    setUsers: (state, action: PayloadAction<User[]>) => {
      state.users = action.payload;
      state.isLoading = false;
      state.error = null;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
      state.isLoading = false;
    },
    addPokemonToUser: (state, action: PayloadAction<{ userId: string; pokemon: UserPokemon }>) => {
      const { userId, pokemon } = action.payload;
      const user = state.users.find(u => u.uid === userId);
      if (user) {
        // Проверяем, что покемон еще не добавлен
        const existingPokemon = user.pokemons.find(p => p.id === pokemon.id);
        if (!existingPokemon) {
          user.pokemons.push(pokemon);
        }
      }
    },
    removePokemonFromUser: (state, action: PayloadAction<{ userId: string; pokemonId: number }>) => {
      const { userId, pokemonId } = action.payload;
      const user = state.users.find(u => u.uid === userId);
      if (user) {
        user.pokemons = user.pokemons.filter(p => p.id !== pokemonId);
      }
    },
    updateUser: (state, action: PayloadAction<{ userId: string; userData: Partial<User> }>) => {
      const { userId, userData } = action.payload;
      const user = state.users.find(u => u.uid === userId);
      if (user) {
        Object.assign(user, userData);
      }
    }
  }
});

export const { setUsers, setLoading, setError, addPokemonToUser, removePokemonFromUser, updateUser } = usersSlice.actions;
export default usersSlice.reducer;
