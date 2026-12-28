import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="site-footer">
      <span>© 2026 퉁인사이드 · BlackBearWow</span>
      <button
        type="button"
        onClick={() =>
          document.getElementById("content-scroll")?.scrollTo({ top: 0 })
        }
      >
        <ArrowUp size={14} aria-hidden="true" /> 맨 위로
      </button>
    </footer>
  );
}
