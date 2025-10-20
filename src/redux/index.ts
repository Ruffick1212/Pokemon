export { store, persistor } from './store';
export { useAppDispatch, useAppSelector } from './hooks';
export { setAuthenticated, setAuthLoading, logout } from './slices/authSlice';
export { setCurrentUser, setUserLoading, updateCurrentUser, addPokemonToCurrentUser, clearUser } from './slices/userSlice';

// Обратная совместимость для старых названий
export { setAuthenticated as setLoginStatus } from './slices/authSlice';
export { setCurrentUser as setUser } from './slices/userSlice';

// Явный реэкспорт для совместимости
export { addPokemonToCurrentUser as addPokemonToCurrentUserAction } from './slices/userSlice';
export { setPokemons, addPokemon, removePokemon, setPokemonsLoading, clearPokemons } from './slices/userPokemonsSlice';
export { setTheme, toggleTheme } from './slices/themeSlice';
export { setUsers, setLoading as setUsersLoading, setError, addPokemonToUser, removePokemonFromUser, updateUser } from './slices/usersSlice';
export { setCurrentPage, setTotalItems, setItemsPerPage, nextPage, prevPage, resetPagination } from './slices/paginationSlice';
export * from './selectors';
export type { RootState, AppDispatch } from './store';
