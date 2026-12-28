import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { useState } from "react";

export default function DeleteModal({ isOpen, onClose, onConfirm, title }) {
  const [password, setPassword] = useState("");

  function close() {
    setPassword("");
    onClose();
  }

  return (
    <Dialog open={isOpen} onClose={close} className="site-dialog">
      <div className="site-dialog-backdrop" aria-hidden="true" />
      <div className="fixed inset-0 grid place-items-center p-3">
        <DialogPanel className="site-modal">
          <DialogTitle>{title}</DialogTitle>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              onConfirm({ password });
              close();
            }}
          >
            <div className="compact-field">
              <input
                type="password"
                aria-label="비밀번호"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <div className="flex justify-end gap-1 pt-2">
              <button type="button" className="board-control" onClick={close}>
                취소
              </button>
              <button type="submit" className="board-primary">
                확인
              </button>
            </div>
          </form>
        </DialogPanel>
      </div>
    </Dialog>
  );
}
