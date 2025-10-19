import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface SessionState {
  isLoginIn: boolean;
  user: User | null;
  isLoading: boolean;
}

const initialState: SessionState = {
  isLoginIn: false,
  user: null,
  isLoading: false
};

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
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    logout: (state) => {
      state.isLoginIn = false;
      state.user = null;
      state.isLoading = false;
    }
  }
});

export const { setLoginStatus, setUser, setLoading, logout } = sessionSlice.actions;
export default sessionSlice.reducer;
