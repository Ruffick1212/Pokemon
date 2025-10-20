import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface UserPokemon {
  id: number;
  name: string;
  image: string | null;
}

export interface SessionState {
  isLoginIn: boolean;
  user: User | null;
  isLoading: boolean;
}

// Функция для получения сохраненного состояния
const getInitialState = (): SessionState => {
  try {
    const savedUser = localStorage.getItem('pokedex_user');
    const savedLoginStatus = localStorage.getItem('pokedex_isLoginIn');
    
    if (savedUser && savedLoginStatus === 'true') {
      return {
        isLoginIn: true,
        user: JSON.parse(savedUser),
        isLoading: false
      };
    }
  } catch (error) {
    console.error('Error loading saved state:', error);
  }
  
  return {
    isLoginIn: false,
    user: null,
    isLoading: false
  };
};

const initialState: SessionState = getInitialState();

export const sessionSlice = createSlice({
  name: 'session',
  initialState,
  reducers: {
    setLoginStatus: (state, action: PayloadAction<boolean>) => {
      state.isLoginIn = action.payload;
    },
    setUser: (state, action: PayloadAction<User | null>) => {
      state.user = action.payload;
      state.isLoginIn = !!action.payload;
      
      // Сохраняем в localStorage
      if (action.payload) {
        localStorage.setItem('pokedex_user', JSON.stringify(action.payload));
        localStorage.setItem('pokedex_isLoginIn', 'true');
      } else {
        localStorage.removeItem('pokedex_user');
        localStorage.removeItem('pokedex_isLoginIn');
      }
      
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
        logout: (state) => {
          state.isLoginIn = false;
          state.user = null;
          state.isLoading = false;
          
          // Очищаем localStorage
          localStorage.removeItem('pokedex_user');
          localStorage.removeItem('pokedex_isLoginIn');
        },
    addPokemonToCurrentUser: (state, action: PayloadAction<UserPokemon>) => {
      if (state.user) {
        const existingPokemon = state.user.pokemons.find(p => p.id === action.payload.id);
        if (!existingPokemon) {
          state.user.pokemons.push(action.payload);
          
          // Обновляем localStorage с новыми данными пользователя
          localStorage.setItem('pokedex_user', JSON.stringify(state.user));
        }
      }
    }
  }
});

export const { setLoginStatus, setUser, setLoading, logout, addPokemonToCurrentUser } = sessionSlice.actions;
export default sessionSlice.reducer;
