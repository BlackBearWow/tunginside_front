import { Link } from "react-router-dom";
import { PencilLine } from "lucide-react";

export default function Category({ abbr, name }) {
  return (
    <header className="board-heading">
      <h1>
        {abbr ? (
          <Link to={`/category/${abbr}`}>{name ?? abbr}</Link>
        ) : (
          "전체 글"
        )}
      </h1>
      {abbr && (
        <Link to={`/writePost/${abbr}`} className="board-primary">
          <PencilLine size={15} aria-hidden="true" />
          글쓰기
        </Link>
      )}
    </header>
  );
}
