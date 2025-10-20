import React from 'react';
import { useAppSelector, useAppDispatch, nextPage, prevPage, setCurrentPage, selectPaginationInfo } from '../../../redux';

import styles from './Pagination.module.css';

interface PaginationProps {
  onPageChange?: (page: number) => void;
}

export const Pagination: React.FC<PaginationProps> = React.memo(({ onPageChange }) => {
  const dispatch = useAppDispatch();
  const { currentPage, totalPages } = useAppSelector(selectPaginationInfo);

  const handleNextPage = React.useCallback(() => {
    if (currentPage < totalPages) {
      dispatch(nextPage());
      onPageChange?.(currentPage + 1);
    }
  }, [dispatch, currentPage, totalPages, onPageChange]);

  const handlePrevPage = React.useCallback(() => {
    if (currentPage > 1) {
      dispatch(prevPage());
      onPageChange?.(currentPage - 1);
    }
  }, [dispatch, currentPage, onPageChange]);

  const handlePageClick = React.useCallback((page: number) => {
    dispatch(setCurrentPage(page));
    onPageChange?.(page);
  }, [dispatch, onPageChange]);

  const getVisiblePages = React.useCallback(() => {
    const delta = 2;
    const range = [];
    const rangeWithDots = [];

    for (let i = Math.max(2, currentPage - delta); i <= Math.min(totalPages - 1, currentPage + delta); i++) {
      range.push(i);
    }

    if (currentPage - delta > 2) {
      rangeWithDots.push(1, '...');
    } else {
      rangeWithDots.push(1);
    }

    rangeWithDots.push(...range);

    if (currentPage + delta < totalPages - 1) {
      rangeWithDots.push('...', totalPages);
    } else if (totalPages > 1) {
      rangeWithDots.push(totalPages);
    }

    return rangeWithDots;
  }, [currentPage, totalPages]);

  if (totalPages <= 1) return null;

  return (
    <div className={styles.pagination}>
      <button
        className={`${styles.pageButton} ${styles.prevButton}`}
        onClick={handlePrevPage}
        disabled={currentPage === 1}
      >
        ← Previous
      </button>

      <div className={styles.pageNumbers}>
        {getVisiblePages().map((page, index) => (
          <button
            key={index}
            className={`${styles.pageButton} ${styles.pageNumber} ${
              page === currentPage ? styles.active : ''
            }`}
            onClick={() => typeof page === 'number' && handlePageClick(page)}
            disabled={page === '...'}
          >
            {page}
          </button>
        ))}
      </div>

      <button
        className={`${styles.pageButton} ${styles.nextButton}`}
        onClick={handleNextPage}
        disabled={currentPage === totalPages}
      >
        Next →
      </button>
    </div>
  );
});
