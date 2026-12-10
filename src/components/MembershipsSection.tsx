import { MEMBERSHIP_PLANS } from '../data/gymData';

export type BillingMode = 'monthly' | 'annual';

interface MembershipsSectionProps {
  billing: BillingMode;
  onBillingChange: (mode: BillingMode) => void;
  onSelectPlan: (planName: string) => void;
}

export function MembershipsSection({
  billing,
  onBillingChange,
  onSelectPlan,
}: MembershipsSectionProps) {
  return (
    <section id="memberships" className="py-20 md:py-28 border-b border-outline">
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col gap-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="flex flex-col gap-3 max-w-xl">
            <span className="font-mono text-xs tracking-wider text-on-crimson-tint uppercase">
              Memberships · Zero Initiation Fees
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold text-on-surface tracking-tight text-balance">
              Choose Your Training Tier
            </h2>
            <p className="font-body text-base text-on-surface-variant text-pretty">
              Transparent month-to-month or annual billing. Pause or switch tiers anytime without
              cancellation penalties.
            </p>
          </div>

          {/* Billing Toggle */}
          <div
            role="group"
            aria-label="Billing cycle"
            className="inline-flex items-center p-1 rounded-sm bg-surface-container-low border border-outline self-start"
          >
            <button
              type="button"
              onClick={() => onBillingChange('monthly')}
              aria-pressed={billing === 'monthly'}
              className={`px-4 py-2 rounded-sm font-label text-xs transition-colors duration-150 whitespace-nowrap shrink-0 ${
                billing === 'monthly'
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => onBillingChange('annual')}
              aria-pressed={billing === 'annual'}
              className={`px-4 py-2 rounded-sm font-label text-xs transition-colors duration-150 whitespace-nowrap shrink-0 ${
                billing === 'annual'
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Annual · Save 20%
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 border border-outline divide-y lg:divide-y-0 lg:divide-x divide-outline bg-surface-container-low">
          {MEMBERSHIP_PLANS.map((plan) => {
            const price = billing === 'annual' ? plan.annualPrice : plan.monthlyPrice;
            const isFeatured = Boolean(plan.featured);

            return (
              <article
                key={plan.id}
                className={`p-8 md:p-10 flex flex-col justify-between gap-10 ${
                  isFeatured
                    ? 'bg-surface-container border-t-2 lg:border-t-2 border-t-primary'
                    : 'bg-surface-container-low'
                }`}
              >
                <div className="flex flex-col gap-6">
                  <header className="flex flex-col gap-2">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-headline text-3xl font-bold text-on-surface">
                        {plan.name}
                      </h3>
                      {plan.badge && (
                        <span className="font-mono text-xs uppercase tracking-wider text-primary whitespace-nowrap shrink-0">
                          {plan.badge}
                        </span>
                      )}
                    </div>
                    <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                      {plan.description}
                    </p>
                  </header>

                  <div className="flex items-baseline gap-1.5 pb-6 border-b border-outline">
                    <span className="font-display text-5xl font-extrabold text-on-surface tabular-nums">
                      ${price}
                    </span>
                    <span className="font-body text-sm text-on-surface-variant">/ month</span>
                    {billing === 'annual' && (
                      <span className="ml-auto font-mono text-xs text-on-surface-variant tabular-nums">
                        ${price * 12} billed yearly
                      </span>
                    )}
                  </div>

                  <ul className="flex flex-col gap-3.5">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-3">
                        <span
                          className={`material-symbols-outlined text-lg mt-0.5 ${
                            isFeatured ? 'text-primary' : 'text-on-surface-variant'
                          }`}
                          aria-hidden="true"
                        >
                          check
                        </span>
                        <span className="font-body text-sm text-on-surface leading-snug">
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <footer>
                  <button
                    type="button"
                    onClick={() => onSelectPlan(plan.modalPlanName)}
                    className={`w-full inline-flex items-center justify-center px-6 py-3.5 rounded-sm font-label text-sm transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                      isFeatured
                        ? 'bg-primary text-on-primary hover:bg-primary-hover'
                        : 'bg-surface text-on-surface border border-outline-variant hover:border-primary'
                    }`}
                  >
                    Get Started
                  </button>
                </footer>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
