import { FormEvent, useEffect, useState } from 'react';
import { GYM_CLASSES } from '../data/gymData';
import type { BillingMode } from './MembershipsSection';

export interface ReservationRecord {
  id: string;
  planName: string;
  fullName: string;
  email: string;
  slot?: string;
  billing?: BillingMode;
  createdAt: string;
}

interface BookingModalProps {
  isOpen: boolean;
  planName: string;
  initialSlot?: string;
  billing: BillingMode;
  reservationCount?: number;
  onOpenReservations?: () => void;
  onClose: () => void;
  onConfirm: (record: Omit<ReservationRecord, 'id' | 'createdAt'>) => void;
}

const PLAN_OPTIONS = [
  '7-Day Free Trial',
  'Basic Membership',
  'Pro Membership',
  'Elite Membership',
  'Free Class Pass',
  'Strength Class',
  'HIIT Class',
  'Functional Class',
  'Personal Training',
];

export function BookingModal({
  isOpen,
  planName,
  initialSlot,
  billing,
  reservationCount = 0,
  onOpenReservations,
  onClose,
  onConfirm,
}: BookingModalProps) {
  const [selectedPlan, setSelectedPlan] = useState(planName);
  const [selectedSlot, setSelectedSlot] = useState(initialSlot || '');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSelectedPlan(planName);
      setSelectedSlot(initialSlot || '');
      setErrorMessage('');
      setIsSubmitted(false);
    }
  }, [isOpen, planName, initialSlot]);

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

  const matchingClass = GYM_CLASSES.find((c) => c.modalPlanName === selectedPlan);
  const isMembership = selectedPlan.includes('Membership');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setErrorMessage('Please enter your full name.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setErrorMessage('');
    onConfirm({
      planName: selectedPlan,
      fullName: trimmedName,
      email: trimmedEmail,
      slot: matchingClass ? selectedSlot || matchingClass.scheduleSlots[0] : selectedSlot || undefined,
      billing: isMembership ? billing : undefined,
    });
    setIsSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-surface/85 flex items-center justify-center p-gutter-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
    >
      <div
        className="bg-surface-container-low border border-outline-variant rounded-sm max-w-md w-full p-gutter-xl flex flex-col gap-gutter-lg"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-xs text-primary uppercase tracking-wider">
              {selectedPlan}
            </span>
            <h3 id="modal-title" className="font-headline text-2xl font-bold text-on-surface">
              Claim Your Spot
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

        {!isSubmitted ? (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="pass-select" className="font-label text-label-md text-on-surface">
                Pass or Tier
              </label>
              <select
                id="pass-select"
                value={PLAN_OPTIONS.includes(selectedPlan) ? selectedPlan : 'Personal Training'}
                onChange={(e) => {
                  const nextPlan = e.target.value;
                  setSelectedPlan(nextPlan);
                  const nextClass = GYM_CLASSES.find((c) => c.modalPlanName === nextPlan);
                  setSelectedSlot(nextClass ? nextClass.scheduleSlots[0] : '');
                }}
                className="w-full rounded bg-surface border border-outline-variant px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none"
              >
                {PLAN_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            {matchingClass && (
              <div className="flex flex-col gap-1.5">
                <label htmlFor="session-slot" className="font-label text-label-md text-on-surface">
                  Preferred Session
                </label>
                <select
                  id="session-slot"
                  value={selectedSlot || matchingClass.scheduleSlots[0]}
                  onChange={(e) => setSelectedSlot(e.target.value)}
                  className="w-full rounded bg-surface border border-outline-variant px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none"
                >
                  {matchingClass.scheduleSlots.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="flex flex-col gap-1.5">
              <label htmlFor="member-name" className="font-label text-label-md text-on-surface">
                Full Name
              </label>
              <input
                id="member-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Alex Rivera"
                className="w-full rounded bg-surface border border-outline-variant px-3.5 py-2.5 text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="member-email" className="font-label text-label-md text-on-surface">
                Email Address
              </label>
              <input
                id="member-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@domain.com"
                className="w-full rounded bg-surface border border-outline-variant px-3.5 py-2.5 text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none"
              />
            </div>

            {errorMessage && (
              <p role="alert" className="font-body text-body-sm text-primary">
                {errorMessage}
              </p>
            )}

            <button
              type="submit"
              className="w-full mt-2 inline-flex items-center justify-center px-6 py-3 rounded-sm bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors"
            >
              <span>Confirm Pass</span>
            </button>

            {reservationCount > 0 && onOpenReservations && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenReservations();
                }}
                className="self-center font-body text-xs text-on-surface-variant hover:text-on-surface underline underline-offset-4 transition-colors"
              >
                View saved passes ({reservationCount})
              </button>
            )}
          </form>
        ) : (
          <div className="flex flex-col gap-3 py-2">
            <div className="flex items-center gap-2 text-success">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                check_circle
              </span>
              <span className="font-title text-title-md text-on-surface">Pass Reserved</span>
            </div>
            <p className="font-body text-body-sm text-on-surface-variant">
              Check your inbox at <span className="text-on-surface">{email}</span> for your 24/7
              digital keycard and onboarding schedule.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="w-full mt-1 inline-flex items-center justify-center px-6 py-2.5 rounded bg-surface-container text-on-surface border border-outline-variant font-label text-label-md hover:border-primary"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
