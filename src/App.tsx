import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';

import { Layout } from '@common/layout';
import { ThemeProvider } from '@common/providers/ThemeProvider';
import { AuthPage, PokemonPage, PokemonsPage, ProfilePage, SettingsPage, UsersPage } from '@pages';
import { ROUTES } from '@utils/constants';
import { useAppSelector } from './redux';

import '@assets/css/global.css';

export const AuthApp = () => (
  <Routes>
    <Route path={ROUTES.AUTH} element={<AuthPage />} />
    <Route path='*' element={<Navigate to={ROUTES.AUTH} />} />
  </Routes>
);

export const App = () => {
  const { isLoginIn, isLoading } = useAppSelector((state) => state.session);

  if (isLoading) return null;

  return (
    <ThemeProvider>
      <BrowserRouter>
        {!isLoginIn && <AuthApp />}
        {isLoginIn && (
          <Routes>
            <Route element={<Layout />}>
              <Route path={ROUTES.POKEMONS} element={<PokemonsPage />} />
              <Route path={ROUTES.POKEMON} element={<PokemonPage />} />
              <Route path={ROUTES.PROFILE} element={<ProfilePage />} />
              <Route path={ROUTES.SETTINGS} element={<SettingsPage />} />
              <Route path={ROUTES.USERS} element={<UsersPage />} />
              <Route path='*' element={<Navigate to={ROUTES.POKEMONS} />} />
            </Route>
          </Routes>
        )}
      </BrowserRouter>
    </ThemeProvider>
  );
};

export default App;
