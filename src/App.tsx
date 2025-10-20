import React, { Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';

import { Layout } from '@common/layout';
import { ThemeProvider } from '@common/providers/ThemeProvider';
import { Spinner } from '@common';
import { ROUTES } from '@utils/constants';
import { useAppSelector } from './redux';


const AuthPage = React.lazy(() => import('./pages/AuthPage/AuthPage').then(module => ({ default: module.AuthPage })));
const PokemonPage = React.lazy(() => import('./pages/PokemonPage/PokemonPage').then(module => ({ default: module.PokemonPage })));
const PokemonsPage = React.lazy(() => import('./pages/PokemonsPage/PokemonsPage').then(module => ({ default: module.PokemonsPage })));
const ProfilePage = React.lazy(() => import('./pages/ProfilePage/ProfilePage').then(module => ({ default: module.ProfilePage })));
const SettingsPage = React.lazy(() => import('./pages/SettingsPage/SettingsPage').then(module => ({ default: module.SettingsPage })));
const UsersPage = React.lazy(() => import('./pages/UsersPage/UsersPage').then(module => ({ default: module.UsersPage })));

import '@assets/css/global.css';

export const AuthApp = () => (
  <Suspense fallback={<Spinner />}>
    <Routes>
      <Route path={ROUTES.AUTH} element={<AuthPage />} />
      <Route path='*' element={<Navigate to={ROUTES.AUTH} />} />
    </Routes>
  </Suspense>
);

export const App = () => {
  const { isAuthenticated } = useAppSelector((state) => state.auth);
  
  // Отладочная информация
  React.useEffect(() => {
    console.log('App isAuthenticated:', isAuthenticated);
  }, [isAuthenticated]);

  return (
    <ThemeProvider>
      <BrowserRouter>
        {!isAuthenticated && <AuthApp />}
        {isAuthenticated && (
          <Suspense fallback={<Spinner />}>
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
          </Suspense>
        )}
      </BrowserRouter>
    </ThemeProvider>
  );
};

export default App;
