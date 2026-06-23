function Pagination({
  currentPage,
  totalPages,
  setCurrentPage,
}) {
  const pageNumbers = [];

  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i);
  }

  return (
    <div className="pagination">
      {/* Previous Button */}
      <button
        className="page-btn"
        disabled={currentPage === 1}
        onClick={() =>
          setCurrentPage(currentPage - 1)
        }
      >
        Previous
      </button>

      {/* Page Numbers */}
      {pageNumbers.map((number) => (
        <button
          key={number}
          className={
            currentPage === number
              ? "page-number active"
              : "page-number"
          }
          onClick={() =>
            setCurrentPage(number)
          }
        >
          {number}
        </button>
      ))}

      {/* Next Button */}
      <button
        className="page-btn"
        disabled={currentPage === totalPages}
        onClick={() =>
          setCurrentPage(currentPage + 1)
        }
      >
        Next
      </button>
    </div>
  );
}

export default Pagination;