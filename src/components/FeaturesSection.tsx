import { FEATURES } from '../data/gymData';

export function FeaturesSection() {
  return (
    <section
      id="about"
      className="py-20 md:py-28 bg-surface-container-low border-b border-outline"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Editorial Column */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          <span className="font-mono text-xs tracking-wider text-on-crimson-tint uppercase">
            Facility Standard · 16,500 sq ft
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold text-on-surface tracking-tight text-balance">
            Built for Serious Results
          </h2>
          <p className="font-body text-base text-on-surface-variant leading-relaxed text-pretty">
            Every square foot is engineered to remove friction between you and your next personal
            record—no waiting for racks, no gimmicks, and no lock-in contracts.
          </p>

          <dl className="mt-4 pt-6 border-t border-outline grid grid-cols-2 gap-6">
            <div>
              <dt className="font-mono text-xs text-on-surface-variant uppercase">Barbell Fleet</dt>
              <dd className="font-headline text-xl font-bold text-on-surface mt-1">
                Calibrated Eleiko &amp; Rogue
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs text-on-surface-variant uppercase">Turf Lane</dt>
              <dd className="font-headline text-xl font-bold text-on-surface mt-1 tabular-nums">
                40-Yard Sled Track
              </dd>
            </div>
          </dl>
        </div>

        {/* Right Numbered Capability Ledger */}
        <div className="lg:col-span-7 border-t border-b border-outline divide-y divide-outline">
          {FEATURES.map((item, idx) => {
            const indexLabel = String(idx + 1).padStart(2, '0');
            return (
              <article
                key={item.id}
                className="py-6 md:py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
              >
                <span className="sm:col-span-2 font-mono text-sm text-primary tabular-nums">
                  {indexLabel}.
                </span>
                <div className="sm:col-span-10 flex flex-col gap-2">
                  <h3 className="font-headline text-2xl font-bold text-on-surface">
                    {item.title}
                  </h3>
                  <p className="font-body text-sm md:text-base text-on-surface-variant leading-relaxed text-pretty">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
