interface CtaBannerProps {
  onOpenModal: (planName: string) => void;
}

export function CtaBanner({ onOpenModal }: CtaBannerProps) {
  return (
    <section className="py-20 md:py-24 bg-surface-container-low border-b border-outline">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="bg-surface border border-outline-variant rounded-sm p-8 md:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="font-mono text-xs tracking-wider text-primary uppercase">
              7-Day Free Trial · All-Access Pass
            </span>
            <h2 className="font-display text-3xl md:text-5xl font-extrabold text-on-surface tracking-tight text-balance">
              Ready to start your journey? Join today.
            </h2>
            <p className="font-body text-base text-on-surface-variant text-pretty">
              Claim a complimentary 7-day all-access pass including one coach-led Strength or HIIT
              session.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => onOpenModal('Pro Membership')}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-sm bg-primary text-on-primary font-label text-sm hover:bg-primary-hover transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>Join Now</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('7-Day Free Trial')}
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-sm bg-transparent text-on-surface border border-outline-variant font-label text-sm hover:border-primary transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Book Free Trial
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
