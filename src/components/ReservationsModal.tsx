import { useEffect } from 'react';
import type { ReservationRecord } from './BookingModal';

interface ReservationsModalProps {
  isOpen: boolean;
  reservations: ReservationRecord[];
  onClose: () => void;
  onCancelReservation: (id: string) => void;
  onBookAnother: () => void;
}

export function ReservationsModal({
  isOpen,
  reservations,
  onClose,
  onCancelReservation,
  onBookAnother,
}: ReservationsModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-surface/85 flex items-center justify-center p-gutter-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reservations-title"
      onClick={onClose}
    >
      <div
        className="bg-surface-container-low border border-outline-variant rounded-sm max-w-lg w-full p-gutter-xl flex flex-col gap-gutter-lg max-h-[85vh] overflow-y-auto"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-xs text-primary uppercase tracking-wider">
              Member Passes
            </span>
            <h3 id="reservations-title" className="font-headline text-2xl font-bold text-on-surface">
              Your Reserved Passes
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-sm bg-surface-container border border-outline flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:border-primary transition-colors"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {reservations.length === 0 ? (
          <p className="font-body text-body-sm text-on-surface-variant py-4">
            No active passes reserved yet. Book a 7-Day Free Trial or membership tier to claim
            your digital keycard.
          </p>
        ) : (
          <ul className="flex flex-col gap-3">
            {reservations.map((item) => (
              <li
                key={item.id}
                className="bg-surface-container border border-outline rounded-md p-4 flex items-start justify-between gap-4"
              >
                <div className="flex flex-col gap-1">
                  <span className="font-title text-title-md text-on-surface">{item.planName}</span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    {item.fullName} · {item.email}
                  </span>
                  {(item.slot || item.billing) && (
                    <span className="font-mono text-mono-sm text-on-crimson-tint tabular-nums">
                      {[item.slot, item.billing ? `${item.billing} billing` : null]
                        .filter(Boolean)
                        .join(' · ')}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => onCancelReservation(item.id)}
                  className="px-3 py-1.5 rounded bg-surface border border-outline-variant font-label text-label-md text-on-surface-variant hover:text-on-surface hover:border-primary transition-colors shrink-0"
                >
                  Cancel
                </button>
              </li>
            ))}
          </ul>
        )}

        <div className="flex items-center justify-end gap-3 pt-2 border-t border-outline">
          <button
            type="button"
            onClick={onBookAnother}
            className="inline-flex items-center justify-center px-5 py-2.5 rounded bg-primary text-on-primary font-label text-label-md hover:bg-primary-hover transition-colors"
          >
            Book Another Pass
          </button>
        </div>
      </div>
    </div>
  );
}
