import { TRAINERS } from '../data/gymData';
import { ResilientImage } from './ResilientImage';

interface TrainersSectionProps {
  onSelectTrainer: (trainerName: string) => void;
}

export function TrainersSection({ onSelectTrainer }: TrainersSectionProps) {
  return (
    <section
      id="trainers"
      className="py-20 md:py-28 bg-surface-container-low border-b border-outline"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col gap-12">
        <div className="flex flex-col gap-3 max-w-2xl">
          <span className="font-mono text-xs tracking-wider text-on-crimson-tint uppercase">
            Coaching Staff · CSCS &amp; USAW Certified
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold text-on-surface tracking-tight text-balance">
            Meet Your Coaches
          </h2>
          <p className="font-body text-base text-on-surface-variant text-pretty">
            Experienced strength specialists committed to technical mastery and long-term
            durability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {TRAINERS.map((trainer) => (
            <article
              key={trainer.id}
              className="group bg-surface-container border border-outline rounded-sm overflow-hidden flex flex-col hover:border-primary transition-colors duration-150"
            >
              <div className="aspect-[3/4] overflow-hidden bg-surface">
                <ResilientImage
                  src={trainer.imageUrl}
                  alt={trainer.imageAlt}
                  fallbackIcon="person"
                  className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-200"
                />
              </div>
              <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                <div className="flex flex-col gap-2">
                  <span className="font-mono text-xs text-on-crimson-tint uppercase tracking-wider">
                    {trainer.specialty}
                  </span>
                  <h3 className="font-headline text-2xl font-bold text-on-surface">
                    {trainer.name}
                  </h3>
                  <p className="font-body text-sm text-on-surface-variant leading-relaxed text-pretty">
                    {trainer.bio}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectTrainer(`Personal Training · ${trainer.name}`)}
                  className="inline-flex items-center gap-1.5 font-label text-sm text-on-surface group-hover:text-primary transition-colors duration-150 self-start"
                >
                  <span>Book 1-on-1 Consult</span>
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
