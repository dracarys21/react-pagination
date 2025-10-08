import { allProducts } from "./data.js";
import { useState } from "react";

export default function PaginatedProductList() {
  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(allProducts.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const visibleProducts = allProducts.slice(startIndex, startIndex + pageSize);
  const isPrevDisabled = currentPage == 1 ? true : false;
  const isNextDisabled = currentPage == totalPages ? true : false;

  function goNext() {
    setCurrentPage(Math.min(currentPage + 1, totalPages));
  }

  function goPrev() {
    setCurrentPage(Math.max(currentPage - 1, 1));
  }

  return (
    <div>
      <PageList visibleProducts={visibleProducts} />
      <PaginationToolbar
        pageNumber={currentPage}
        totalPages={totalPages}
        goNext={goNext}
        goPrev={goPrev}
        isPrevDisabled={isPrevDisabled}
        isNextDisabled={isNextDisabled}
        onPageSizeChanged={setPageSize}
      />
    </div>
  );
}

function PageSizeDropdown({ onChange }) {
  return (
    <select onChange={(e) => onChange(e.target.value)}>
      <option value="10">Page size 10</option>
      <option value="20">Page size 20</option>
      <option value="25">Page size 25</option>
      <option value="50">Page size 50</option>
    </select>
  );
}

function PageList({ visibleProducts }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Price</th>
        </tr>
      </thead>
      <tbody>
        {visibleProducts.map((item) => (
          <tr key={item.id}>
            <td>{item.name}</td>
            <td>{item.price}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function PaginationToolbar({
  pageNumber,
  totalPages,
  goNext,
  goPrev,
  isPrevDisabled,
  isNextDisabled,
  onPageSizeChanged,
}) {
  return (
    <div>
      <PaginationButton
        displayText="Previous Page"
        onClick={goPrev}
        isDisabled={isPrevDisabled}
      />
      <PageNumberLabel pageNumber={pageNumber} totalPages={totalPages} />
      <PaginationButton
        displayText="Next Page"
        onClick={goNext}
        isDisabled={isNextDisabled}
      />
      <br />
      <PageSizeDropdown onChange={onPageSizeChanged} />
    </div>
  );
}

function PaginationButton({ displayText, onClick, isDisabled }) {
  return (
    <button aria-label={displayText} onClick={onClick} disabled={isDisabled}>
      {displayText}
    </button>
  );
}

function PageNumberLabel({ pageNumber, totalPages }) {
  return (
    <label className="page-number-label">
      Page {pageNumber} of {totalPages}
    </label>
  );
}
