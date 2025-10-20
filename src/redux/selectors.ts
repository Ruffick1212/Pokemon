import { createSelector } from '@reduxjs/toolkit';
import { RootState } from './store';

// Селекторы для аутентификации
export const selectAuth = (state: RootState) => state.auth;
export const selectIsAuthenticated = createSelector(
  [selectAuth],
  (auth) => auth.isAuthenticated
);

// Селекторы для пользователя
export const selectUser = (state: RootState) => state.user;
export const selectCurrentUser = createSelector(
  [selectUser],
  (user) => user.currentUser
);
export const selectUserLoading = createSelector(
  [selectUser],
  (user) => user.isLoading
);

// Селекторы для покемонов пользователя
export const selectUserPokemons = (state: RootState) => state.userPokemons;
export const selectPokemons = createSelector(
  [selectUserPokemons],
  (userPokemons) => userPokemons.pokemons
);

// Селекторы для пагинации
export const selectPagination = (state: RootState) => state.pagination;
export const selectCurrentPage = createSelector(
  [selectPagination],
  (pagination) => pagination.currentPage
);
export const selectItemsPerPage = createSelector(
  [selectPagination],
  (pagination) => pagination.itemsPerPage
);
export const selectTotalPages = createSelector(
  [selectPagination],
  (pagination) => pagination.totalPages
);

// Селекторы для темы
export const selectTheme = (state: RootState) => state.theme;
export const selectCurrentTheme = createSelector(
  [selectTheme],
  (theme) => theme.theme
);

// Селекторы для списка пользователей
export const selectUsers = (state: RootState) => state.users;
export const selectUsersList = createSelector(
  [selectUsers],
  (users) => users.users
);
export const selectUsersLoading = createSelector(
  [selectUsers],
  (users) => users.isLoading
);

// Комбинированные селекторы
export const selectUserWithPokemons = createSelector(
  [selectCurrentUser, selectPokemons],
  (user, pokemons) => user ? { ...user, pokemons } : null
);

export const selectPaginationInfo = createSelector(
  [selectCurrentPage, selectItemsPerPage, selectTotalPages],
  (currentPage, itemsPerPage, totalPages) => ({
    currentPage,
    itemsPerPage,
    totalPages
  })
);
