import { NavLink } from "react-router-dom";
import { useCategoriesStore } from "../store";

export default function CategoryList({ onNavigate }) {
  const categories = useCategoriesStore((state) => state.categories);

  return (
    <nav aria-label="게시판 목록" className="board-navigation">
      <NavLink to="/" end onClick={onNavigate}>
        전체 글
      </NavLink>
      {categories.map(({ abbr, name }) => (
        <NavLink key={abbr} to={`/category/${abbr}`} onClick={onNavigate}>
          {name}
        </NavLink>
      ))}
    </nav>
  );
}
