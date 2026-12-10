import { useEffect } from 'react';

interface LegalModalProps {
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export function LegalModal({ type, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!type) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [type, onClose]);

  if (!type) return null;

  const isPrivacy = type === 'privacy';

  return (
    <div
      className="fixed inset-0 z-50 bg-surface/85 flex items-center justify-center p-gutter-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-surface-container-low border border-outline-variant rounded-lg max-w-lg w-full p-gutter-xl flex flex-col gap-gutter-md"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <h3 id="legal-modal-title" className="font-headline text-headline-sm text-on-surface">
            {isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded bg-surface-container border border-outline flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:border-primary transition-colors"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <p className="font-body text-body-sm text-on-surface-variant text-pretty">
          {isPrivacy
            ? 'IRONFORGE Athletic Club collects only the contact details needed to issue 24/7 digital keycard credentials, manage class reservations, and send onboarding schedules. We never sell member data to third parties.'
            : 'Memberships operate on transparent monthly or annual cycles with zero initiation fees and no lock-in penalties. Cancellations or travel pauses take effect at the end of the current billing period. All members agree to follow facility safety and barbell etiquette standards.'}
        </p>

        <button
          type="button"
          onClick={onClose}
          className="self-end inline-flex items-center justify-center px-5 py-2.5 rounded bg-surface-container text-on-surface border border-outline-variant font-label text-label-md hover:border-primary transition-colors"
        >
          Close
        </button>
      </div>
    </div>
  );
}
