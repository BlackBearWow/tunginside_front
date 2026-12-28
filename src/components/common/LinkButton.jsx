import { Link } from "react-router-dom";

export default function LinkButton({ to, className = "", children }) {
  return (
    <Link to={to} className={`board-control ${className}`}>
      {children}
    </Link>
  );
}
