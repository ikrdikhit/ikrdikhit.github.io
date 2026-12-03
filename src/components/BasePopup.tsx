import { useLayoutEffect, useRef, type MouseEvent, type ReactNode } from 'react';
import { PiX } from 'react-icons/pi';

interface BasePopupProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  className?: string;
  ariaLabel: string;
}

function isBackdrop(event: MouseEvent<HTMLDialogElement>) {
  if (event.target !== event.currentTarget) return false;
  const box = event.currentTarget.getBoundingClientRect();
  return (
    event.clientX < box.left ||
    event.clientX > box.right ||
    event.clientY < box.top ||
    event.clientY > box.bottom
  );
}

export default function BasePopup({
  isOpen,
  onClose,
  children,
  className = 'p-6 max-w-md',
  ariaLabel,
}: BasePopupProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pointerOnBackdrop = useRef(false);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !isOpen) return;

    const opener = document.activeElement;
    const root = document.documentElement;
    if (!root.hasAttribute('data-dialog-open') && !CSS.supports('scrollbar-gutter', 'stable')) {
      root.style.setProperty('--dialog-scrollbar', `${window.innerWidth - root.clientWidth}px`);
    }
    dialog.showModal();
    root.setAttribute('data-dialog-open', '');

    return () => {
      dialog.close();
      if (!document.querySelector('dialog[open]')) {
        root.removeAttribute('data-dialog-open');
        root.style.removeProperty('--dialog-scrollbar');
      }
      if (opener instanceof HTMLElement && opener.isConnected)
        opener.focus({ preventScroll: true });
    };
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      aria-label={ariaLabel}
      className={`site-dialog ${className}`}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onPointerDown={(event) => {
        pointerOnBackdrop.current = isBackdrop(event);
        if (pointerOnBackdrop.current) event.preventDefault();
      }}
      onClick={(event) => {
        if (pointerOnBackdrop.current && isBackdrop(event)) onClose();
        pointerOnBackdrop.current = false;
      }}
    >
      <div className="site-dialog-frame">
        <button
          className="site-dialog-close"
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
        >
          <PiX size={20} aria-hidden="true" />
        </button>
        {children}
      </div>
    </dialog>
  );
}
