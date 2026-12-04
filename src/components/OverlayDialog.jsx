import { useLayoutEffect, useRef } from 'react';

export default function OverlayDialog({ label, onClose, children }) {
  const dialogRef = useRef(null);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-label={label}
      onCancel={event => { event.preventDefault(); onClose(); }}
      className="portfolio-dialog"
    >
      {children}
    </dialog>
  );
}
