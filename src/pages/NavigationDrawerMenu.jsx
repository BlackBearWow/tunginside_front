import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import CategoryList from "./CategoryList";

export default function NavigationDrawerMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  return (
    <>
      <button
        type="button"
        className="site-tool site-board-menu"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(true)}
      >
        <Menu size={17} aria-hidden="true" />
        게시판
      </button>
      <Dialog open={isOpen} onClose={close} className="site-dialog">
        <div className="site-dialog-backdrop" aria-hidden="true" />
        <DialogPanel className="site-drawer">
          <div className="site-drawer-header">
            <DialogTitle>게시판</DialogTitle>
            <button
              type="button"
              className="site-tool"
              aria-label="게시판 메뉴 닫기"
              onClick={close}
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>
          <CategoryList onNavigate={close} />
        </DialogPanel>
      </Dialog>
    </>
  );
}
