import { Link } from "react-router-dom";

function AdminPage() {
  return (
    <div className="compact-page">
      <h1>관리자 페이지</h1>
      <Link to="/makeCategory" className="board-primary">
        카테고리 만들기
      </Link>
    </div>
  );
}

export default AdminPage;
