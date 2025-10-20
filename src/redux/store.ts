import { configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';

import authReducer from './slices/authSlice';
import userReducer from './slices/userSlice';
import userPokemonsReducer from './slices/userPokemonsSlice';
import themeReducer from './slices/themeSlice';
import usersReducer from './slices/usersSlice';
import paginationReducer from './slices/paginationSlice';

const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['auth', 'user', 'theme'] 
};

export const store = configureStore({
  reducer: {
    auth: persistReducer(persistConfig, authReducer),
    user: persistReducer(persistConfig, userReducer),
    userPokemons: userPokemonsReducer,
    theme: persistReducer(persistConfig, themeReducer),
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

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
