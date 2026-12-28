export default function MyButton({ children, onClick, className = "", type }) {
  return (
    <button
      onClick={onClick}
      type={type ?? (onClick ? "button" : "submit")}
      className={`board-control ${className}`}
    >
      {children}
    </button>
  );
}
