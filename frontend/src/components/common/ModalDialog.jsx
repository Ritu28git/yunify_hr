import { useEffect, useId, useRef } from 'react';
import { X } from 'lucide-react';

export const ModalDialog = ({ isOpen, onClose, title, children, maxWidthClass = 'max-w-xl' }) => {
  const dialogRef = useRef(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    const handleClose = () => {
      onClose?.();
    };
    dialog.addEventListener('close', handleClose);
    return () => dialog.removeEventListener('close', handleClose);
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className={`w-[calc(100%-2rem)] ${maxWidthClass} rounded-3xl border border-brand-navy/10 bg-white p-0 text-brand-navy shadow-2xl`}
    >
      <div className="flex items-center justify-between border-b border-brand-navy/10 px-6 py-4">
        <h1 id={titleId} className="font-display text-lg font-bold text-brand-navy">
          {title}
        </h1>
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close modal"
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-brand-navy/60 transition hover:bg-brand-surface hover:text-brand-navy"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
      <div className="max-h-[78vh] overflow-y-auto px-6 py-5">{children}</div>
    </dialog>
  );
};
