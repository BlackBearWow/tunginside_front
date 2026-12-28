import { Bell, Moon, Sun } from "lucide-react";
import { Link } from "react-router-dom";
import { useAnnouncementsStore, useThemeStore } from "../store";
import NavigationDrawerAuth from "./NavigationDrawerAuth";
import NavigationDrawerMenu from "./NavigationDrawerMenu";

export default function Navigation() {
  const { isDarkMode, toggleDarkMode } = useThemeStore();
  const unreadCount = useAnnouncementsStore((state) => state.getUnreadCount());

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link to="/" className="site-brand">
          <img src="/tungtungtung.jpg" alt="" width="26" height="26" />
          퉁인사이드
        </Link>
        <nav className="site-actions" aria-label="서비스 메뉴">
          <NavigationDrawerMenu />
          <Link
            to="/notification"
            className="site-tool"
            aria-label={
              unreadCount
                ? `공지사항, 읽지 않은 공지 ${unreadCount}개`
                : "공지사항"
            }
          >
            <Bell size={17} aria-hidden="true" />
            <span className="site-tool-label">공지</span>
            {unreadCount > 0 && (
              <span className="site-unread" aria-hidden="true" />
            )}
          </Link>
          <button
            type="button"
            className="site-tool"
            aria-label="어두운 테마"
            aria-pressed={isDarkMode}
            onClick={toggleDarkMode}
          >
            {isDarkMode ? (
              <Sun size={17} aria-hidden="true" />
            ) : (
              <Moon size={17} aria-hidden="true" />
            )}
            <span className="site-tool-label">테마</span>
          </button>
          <NavigationDrawerAuth
            className="site-tool"
            word={<span className="site-tool-label">계정</span>}
          />
        </nav>
      </div>
    </header>
  );
}
