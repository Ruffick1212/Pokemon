import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface AuthState {
  isAuthenticated: boolean;
  isLoading: boolean;
}

// Функция для получения сохраненного состояния аутентификации
const getInitialAuthState = (): AuthState => {
  try {
    const savedLoginStatus = localStorage.getItem('pokedex_isLoginIn');
    return {
      isAuthenticated: savedLoginStatus === 'true',
      isLoading: false
    };
  } catch (error) {
    console.error('Error loading auth state:', error);
    return {
      isAuthenticated: false,
      isLoading: false
    };
  }
};

const initialState: AuthState = getInitialAuthState();

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAuthenticated: (state, action: PayloadAction<boolean>) => {
      state.isAuthenticated = action.payload;
      
      // Обновляем localStorage
      if (action.payload) {
        localStorage.setItem('pokedex_isLoginIn', 'true');
      } else {
        localStorage.removeItem('pokedex_isLoginIn');
      }
    },
    setAuthLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.isLoading = false;
      
      // Очищаем localStorage
      localStorage.removeItem('pokedex_isLoginIn');
    }
  }
});

export const { setAuthenticated, setAuthLoading, logout } = authSlice.actions;
export default authSlice.reducer;
