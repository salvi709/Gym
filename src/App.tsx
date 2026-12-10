import { useEffect, useState } from 'react';
import { BookingModal, type ReservationRecord } from './components/BookingModal';
import { ClassesSection } from './components/ClassesSection';
import { CtaBanner } from './components/CtaBanner';
import { FaqSection } from './components/FaqSection';
import { FeaturesSection } from './components/FeaturesSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LegalModal } from './components/LegalModal';
import { MembershipsSection, type BillingMode } from './components/MembershipsSection';
import { Navbar } from './components/Navbar';
import { ReservationsModal } from './components/ReservationsModal';
import { TestimonialsSection } from './components/TestimonialsSection';
import { TrainersSection } from './components/TrainersSection';

const STORAGE_KEY = 'ironforge_reservations_v1';

function loadReservations(): ReservationRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [billing, setBilling] = useState<BillingMode>('monthly');
  const [activeSection, setActiveSection] = useState('home');
  const [modalPlan, setModalPlan] = useState<string | null>(null);
  const [modalSlot, setModalSlot] = useState<string | undefined>(undefined);
  const [reservationsOpen, setReservationsOpen] = useState(false);
  const [legalType, setLegalType] = useState<'privacy' | 'terms' | null>(null);
  const [reservations, setReservations] = useState<ReservationRecord[]>(loadReservations);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reservations));
    } catch {
      // Ignore storage quota errors
    }
  }, [reservations]);

  useEffect(() => {
    const sectionIds = ['home', 'memberships', 'about', 'classes', 'trainers', 'faq', 'contact'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const openModal = (planName: string, slot?: string) => {
    setModalPlan(planName);
    setModalSlot(slot);
  };

  const handleConfirmReservation = (data: Omit<ReservationRecord, 'id' | 'createdAt'>) => {
    const nextRecord: ReservationRecord = {
      ...data,
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      createdAt: new Date().toISOString(),
    };
    setReservations((prev) => [nextRecord, ...prev]);
  };

  const handleCancelReservation = (id: string) => {
    setReservations((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Navbar activeSection={activeSection} onOpenModal={(plan) => openModal(plan)} />

      <main className="flex-1">
        <HeroSection onOpenModal={(plan) => openModal(plan)} />

        <MembershipsSection
          billing={billing}
          onBillingChange={setBilling}
          onSelectPlan={(plan) => openModal(plan)}
        />

        <FeaturesSection />

        <ClassesSection onBookClass={(className, slot) => openModal(className, slot)} />

        <TrainersSection onSelectTrainer={(trainerLabel) => openModal(trainerLabel)} />

        <TestimonialsSection />

        <FaqSection />

        <CtaBanner onOpenModal={(plan) => openModal(plan)} />
      </main>

      <Footer onOpenLegalModal={(type) => setLegalType(type)} />

      <BookingModal
        isOpen={Boolean(modalPlan)}
        planName={modalPlan || 'Pro Membership'}
        initialSlot={modalSlot}
        billing={billing}
        reservationCount={reservations.length}
        onOpenReservations={() => setReservationsOpen(true)}
        onClose={() => setModalPlan(null)}
        onConfirm={handleConfirmReservation}
      />

      <ReservationsModal
        isOpen={reservationsOpen}
        reservations={reservations}
        onClose={() => setReservationsOpen(false)}
        onCancelReservation={handleCancelReservation}
        onBookAnother={() => {
          setReservationsOpen(false);
          openModal('7-Day Free Trial');
        }}
      />

      <LegalModal type={legalType} onClose={() => setLegalType(null)} />
    </div>
  );
}
