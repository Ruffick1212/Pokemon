import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface PaginationState {
  currentPage: number;
  itemsPerPage: number;
  totalItems: number;
  totalPages: number;
}

const initialState: PaginationState = {
  currentPage: 1,
  itemsPerPage: 20,
  totalItems: 0,
  totalPages: 0
};

export const paginationSlice = createSlice({
  name: 'pagination',
  initialState,
  reducers: {
    setCurrentPage: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload;
    },
    setTotalItems: (state, action: PayloadAction<number>) => {
      state.totalItems = action.payload;
      state.totalPages = Math.ceil(action.payload / state.itemsPerPage);
    },
    setItemsPerPage: (state, action: PayloadAction<number>) => {
      state.itemsPerPage = action.payload;
      state.totalPages = Math.ceil(state.totalItems / action.payload);
      // Сброс на первую страницу при изменении количества элементов
      state.currentPage = 1;
    },
    nextPage: (state) => {
      if (state.currentPage < state.totalPages) {
        state.currentPage += 1;
      }
    },
    prevPage: (state) => {
      if (state.currentPage > 1) {
        state.currentPage -= 1;
      }
    },
    resetPagination: (state) => {
      state.currentPage = 1;
      state.totalItems = 0;
      state.totalPages = 0;
    }
  }
});

export const { 
  setCurrentPage, 
  setTotalItems, 
  setItemsPerPage, 
  nextPage, 
  prevPage, 
  resetPagination 
} = paginationSlice.actions;

export default paginationSlice.reducer;

