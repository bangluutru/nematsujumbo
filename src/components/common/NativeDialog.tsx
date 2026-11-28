import { useEffect, useRef, type ReactNode } from 'react';
import { CloseCrossIcon } from '../icons';

interface NativeDialogProps {
  open: boolean;
  onClose: () => void;
  titleId: string;
  title: string;
  lightDismiss?: boolean;
  closeLabel: string;
  children: ReactNode;
  maxWidthClass?: string;
}

/**
 * Native <dialog> component adhering strictly to Modern Web Guidance:
 * - Uses showModal() (no manual role="dialog", aria-modal, or focus trap).
 * - Uses declarative closedby="any" when lightDismiss is enabled, plus pointer-bounds
 *   fallback for Safari browsers lacking HTMLDialogElement.prototype.closedBy.
 * - Uses level-1 heading for modal main heading.
 */
export function NativeDialog({
  open,
  onClose,
  titleId,
  title,
  lightDismiss = true,
  closeLabel,
  children,
  maxWidthClass = 'max-w-xl',
}: NativeDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Safari fallback for light-dismiss when closedBy is unsupported
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !lightDismiss) return;
    if ('closedBy' in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, [lightDismiss]);

  const handleClose = () => {
    const dialog = dialogRef.current;
    if (dialog) dialog.returnValue = '';
    onClose();
  };

  const closedByProp = lightDismiss ? ({ closedby: 'any' } as Record<string, string>) : ({ closedby: 'closerequest' } as Record<string, string>);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={handleClose}
      className={maxWidthClass}
      {...closedByProp}
    >
      {/* Mobile bottom-sheet handle visual cue (< 640px) */}
      <div className="flex justify-center pt-2.5 sm:hidden" aria-hidden="true">
        <span className="h-1.5 w-11 rounded-full bg-[var(--seal-border-strong)]" />
      </div>
      <div className="flex items-start justify-between gap-4 border-b border-[var(--seal-border)] px-5 py-3.5 sm:px-6 sm:py-4">
        <h1 id={titleId} className="font-display text-lg font-bold text-[var(--ink)] sm:text-xl">
          {title}
        </h1>
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label={closeLabel}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--seal-border)] bg-[var(--washi-bg)] text-[var(--ink-secondary)] transition hover:border-[var(--torii)] hover:text-[var(--torii-text)]"
        >
          <CloseCrossIcon size={18} />
        </button>
      </div>
      <div className="max-h-[75dvh] overflow-y-auto px-5 py-4 sm:px-6 sm:py-5">{children}</div>
    </dialog>
  );
}
