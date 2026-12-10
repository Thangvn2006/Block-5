import { Pagination as BsPagination } from "react-bootstrap";

function Pagination({ currentPage, totalPages, onPageChange }) {
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <div className="d-flex flex-column align-items-center mt-4">
      <BsPagination className="mb-2">
        <BsPagination.Prev
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
        />
        {pages.map((page) => (
          <BsPagination.Item
            key={page}
            active={page === currentPage}
            disabled={page === currentPage}
            onClick={() => onPageChange(page)}
          >
            {page}
          </BsPagination.Item>
        ))}
        <BsPagination.Next
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
        />
      </BsPagination>
      <small className="text-muted">
        Page {currentPage} of {totalPages}
      </small>
    </div>
  );
}

export default Pagination;
