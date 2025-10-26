import { configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer, PersistConfig } from 'redux-persist';
import storage from 'redux-persist/lib/storage';

import authReducer, { AuthState } from './slices/authSlice';
import userReducer, { UserState } from './slices/userSlice';
import userPokemonsReducer, { UserPokemonsState } from './slices/userPokemonsSlice';
import themeReducer, { ThemeState } from './slices/themeSlice';
import usersReducer, { UsersState } from './slices/usersSlice';
import paginationReducer, { PaginationState } from './slices/paginationSlice';

export interface RootState {
  auth: AuthState;
  user: UserState;
  userPokemons: UserPokemonsState;
  theme: ThemeState;
  users: UsersState;
  pagination: PaginationState;
}

const persistConfig: PersistConfig<RootState> = {
  key: 'root',
  storage,
  whitelist: ['auth', 'user', 'theme'] as (keyof RootState)[]
};

const persistedAuthReducer = persistReducer(persistConfig, authReducer);
const persistedUserReducer = persistReducer(persistConfig, userReducer);
const persistedThemeReducer = persistReducer(persistConfig, themeReducer);

export const store = configureStore<RootState>({
  reducer: {
    auth: persistedAuthReducer,
    user: persistedUserReducer,
    userPokemons: userPokemonsReducer,
    theme: persistedThemeReducer,
    users: usersReducer,
    pagination: paginationReducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE']
      }
    })
});

export const persistor = persistStore(store);

export type AppDispatch = typeof store.dispatch;