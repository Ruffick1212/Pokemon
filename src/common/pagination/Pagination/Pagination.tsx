import React from 'react';
import { useAppSelector, useAppDispatch, nextPage, prevPage, setCurrentPage } from '../../../redux';

import styles from './Pagination.module.css';

interface PaginationProps {
  onPageChange?: (page: number) => void;
}

export const Pagination: React.FC<PaginationProps> = ({ onPageChange }) => {
  const dispatch = useAppDispatch();
  const { currentPage, totalPages } = useAppSelector((state) => state.pagination);

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      dispatch(nextPage());
      onPageChange?.(currentPage + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      dispatch(prevPage());
      onPageChange?.(currentPage - 1);
    }
  };

  const handlePageClick = (page: number) => {
    dispatch(setCurrentPage(page));
    onPageChange?.(page);
  };

  const getVisiblePages = () => {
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
  };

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
};
