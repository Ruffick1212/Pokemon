import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface UserPokemon {
  id: number;
  name: string;
  image: string | null;
}

export interface User {
  id: string;
  name: string;
  email: string;
  photoURL?: string;
  pokemons: UserPokemon[];
}

export interface UserState {
  currentUser: User | null;
  isLoading: boolean;
}

// Функция для получения сохраненного состояния пользователя
const getInitialUserState = (): UserState => {
  try {
    const savedUser = localStorage.getItem('pokedex_user');
    if (savedUser) {
      return {
        currentUser: JSON.parse(savedUser),
        isLoading: false
      };
    }
  } catch (error) {
    console.error('Error loading user state:', error);
  }
  
  return {
    currentUser: null,
    isLoading: false
  };
};

const initialState: UserState = getInitialUserState();

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setCurrentUser: (state, action: PayloadAction<User | null>) => {
      state.currentUser = action.payload;
      
      // Обновляем localStorage
      if (action.payload) {
        localStorage.setItem('pokedex_user', JSON.stringify(action.payload));
      } else {
        localStorage.removeItem('pokedex_user');
      }
    },
    setUserLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    updateCurrentUser: (state, action: PayloadAction<Partial<User>>) => {
      if (state.currentUser) {
        // Обновляем данные пользователя
        Object.assign(state.currentUser, action.payload);
        
        // Обновляем localStorage с новыми данными пользователя
        localStorage.setItem('pokedex_user', JSON.stringify(state.currentUser));
      }
    },
    addPokemonToCurrentUser: (state, action: PayloadAction<UserPokemon>) => {
      if (state.currentUser) {
        const existingPokemon = state.currentUser.pokemons.find(p => p.id === action.payload.id);
        if (!existingPokemon) {
          state.currentUser.pokemons.push(action.payload);
          
          // Обновляем localStorage с новыми данными пользователя
          localStorage.setItem('pokedex_user', JSON.stringify(state.currentUser));
        }
      }
    },
    clearUser: (state) => {
      state.currentUser = null;
      state.isLoading = false;
      
      // Очищаем localStorage
      localStorage.removeItem('pokedex_user');
    }
  }
});

export const { setCurrentUser, setUserLoading, updateCurrentUser, addPokemonToCurrentUser, clearUser } = userSlice.actions;
export default userSlice.reducer;
