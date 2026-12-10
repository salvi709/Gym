import { GYM_CLASSES } from '../data/gymData';
import { ResilientImage } from './ResilientImage';

interface ClassesSectionProps {
  onBookClass: (className: string, slot?: string) => void;
}

export function ClassesSection({ onBookClass }: ClassesSectionProps) {
  return (
    <section id="classes" className="py-20 md:py-28 border-b border-outline">
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col gap-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="flex flex-col gap-3 max-w-xl">
            <span className="font-mono text-xs tracking-wider text-on-crimson-tint uppercase">
              Training Programs · Capped at 14 Athletes
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold text-on-surface tracking-tight text-balance">
              Classes Built for Every Goal
            </h2>
            <p className="font-body text-base text-on-surface-variant text-pretty">
              Coach-led small-group sessions structured around measurable load progression and real
              form feedback every rep.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onBookClass('Free Class Pass')}
            className="self-start inline-flex items-center gap-2 px-5 py-3 rounded-sm bg-surface-container-low text-on-surface border border-outline-variant font-label text-sm hover:border-primary transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <span>Reserve a Class</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {GYM_CLASSES.map((gymClass) => (
            <article
              key={gymClass.id}
              className="group bg-surface-container-low border border-outline rounded-sm overflow-hidden flex flex-col hover:border-primary transition-colors duration-150"
            >
              <div className="aspect-[4/3] overflow-hidden bg-surface-container">
                <ResilientImage
                  src={gymClass.imageUrl}
                  alt={gymClass.imageAlt}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                />
              </div>
              <div className="p-6 flex flex-col flex-1 justify-between gap-6">
                <div className="flex flex-col gap-2.5">
                  <span className="font-mono text-xs text-on-crimson-tint uppercase tracking-wider tabular-nums">
                    {gymClass.meta}
                  </span>
                  <h3 className="font-headline text-2xl font-bold text-on-surface">
                    {gymClass.title}
                  </h3>
                  <p className="font-body text-sm text-on-surface-variant leading-relaxed text-pretty">
                    {gymClass.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onBookClass(gymClass.modalPlanName, gymClass.scheduleSlots[0])}
                  className="inline-flex items-center gap-1.5 font-label text-sm text-on-surface group-hover:text-primary transition-colors duration-150 self-start focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <span>{gymClass.ctaLabel}</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_outward
                  </span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
