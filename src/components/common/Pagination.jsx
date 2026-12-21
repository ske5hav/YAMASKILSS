
import './Pagination.css';

export default function Pagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  totalItems = 0,
  itemsPerPage = 10,
}) {
  const safeTotalPages = Math.max(1, totalPages);
  const safeCurrentPage = Math.min(
    Math.max(1, currentPage),
    safeTotalPages
  );

  if (safeTotalPages <= 1) return null;

  const getPages = () => {
    const pages = [];

    const start = Math.max(1, safeCurrentPage - 2);
    const end = Math.min(safeTotalPages, safeCurrentPage + 2);

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    return pages;
  };

  const startItem =
    totalItems === 0
      ? 0
      : (safeCurrentPage - 1) * itemsPerPage + 1;

  const endItem = Math.min(
    safeCurrentPage * itemsPerPage,
    totalItems
  );

  return (
    <div className="pagination-wrapper">

      <div className="pagination-info">
        Showing <strong>{startItem}-{endItem}</strong> of{' '}
        <strong>{totalItems}</strong> records
      </div>

      <div className="pagination-controls">

        <button
          type="button"
          className="pagination-btn"
          disabled={safeCurrentPage === 1}
          onClick={() => onPageChange?.(safeCurrentPage - 1)}
        >
          Previous
        </button>

        {getPages().map((page) => (
          <button
            type="button"
            key={page}
            className={`pagination-number ${
              safeCurrentPage === page ? 'active' : ''
            }`}
            onClick={() => onPageChange?.(page)}
            aria-current={
              safeCurrentPage === page ? 'page' : undefined
            }
          >
            {page}
          </button>
        ))}

        <button
          type="button"
          className="pagination-btn"
          disabled={safeCurrentPage === safeTotalPages}
          onClick={() => onPageChange?.(safeCurrentPage + 1)}
        >
          Next
        </button>

      </div>
    </div>
  );
}
