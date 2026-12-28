import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { LogIn, User, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useMemberStore } from "../store";

export default function NavigationDrawerAuth({ className, word }) {
  const { member, logoutMember } = useMemberStore();
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  function handleLogout() {
    localStorage.removeItem("authorization");
    logoutMember();
    close();
  }

  return (
    <>
      <button
        type="button"
        className={className}
        aria-label="계정"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(true)}
      >
        {member ? (
          <User size={17} aria-hidden="true" />
        ) : (
          <LogIn size={17} aria-hidden="true" />
        )}
        {word}
      </button>
      <Dialog open={isOpen} onClose={close} className="site-dialog">
        <div className="site-dialog-backdrop" aria-hidden="true" />
        <DialogPanel className="site-drawer site-drawer-right">
          <div className="site-drawer-header">
            <DialogTitle>{member?.nickname ?? "계정"}</DialogTitle>
            <button
              type="button"
              className="site-tool"
              aria-label="계정 메뉴 닫기"
              onClick={close}
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>
          <div className="board-navigation">
            {member ? (
              <>
                <Link to="/myinfo" onClick={close}>
                  내 정보
                </Link>
                {member.role === "ADMIN" && (
                  <Link to="/adminPage" onClick={close}>
                    관리자 페이지
                  </Link>
                )}
                <button type="button" onClick={handleLogout}>
                  로그아웃
                </button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={close}>
                  로그인
                </Link>
                <Link to="/signup" onClick={close}>
                  회원가입
                </Link>
              </>
            )}
          </div>
        </DialogPanel>
      </Dialog>
    </>
  );
}
