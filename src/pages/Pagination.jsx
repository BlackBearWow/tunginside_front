import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export default function Pagination({ page, totalPages }) {
  const { pathname, search } = useLocation();
  if (totalPages <= 1) return null;

  const current = Math.min(page, totalPages);
  const first = Math.max(1, Math.min(current - 2, totalPages - 4));
  const pages = Array.from(
    { length: Math.min(5, totalPages) },
    (_, index) => first + index,
  );

  function pageLink(number) {
    const query = new URLSearchParams(search);
    query.delete("post_id");
    if (number === 1) query.delete("page");
    else query.set("page", number);
    return { pathname, search: query.size ? `?${query}` : "" };
  }

  return (
    <nav className="board-pagination" aria-label="페이지 이동">
      {current > 1 && (
        <Link to={pageLink(current - 1)} aria-label="이전 페이지">
          <ChevronLeft size={15} aria-hidden="true" />
        </Link>
      )}
      {pages.map((number) => (
        <Link
          key={number}
          to={pageLink(number)}
          aria-current={number === page ? "page" : undefined}
        >
          {number}
        </Link>
      ))}
      {current < totalPages && (
        <Link to={pageLink(current + 1)} aria-label="다음 페이지">
          <ChevronRight size={15} aria-hidden="true" />
        </Link>
      )}
    </nav>
  );
}
