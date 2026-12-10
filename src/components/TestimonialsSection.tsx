import { TESTIMONIALS } from '../data/gymData';
import { ResilientImage } from './ResilientImage';

export function TestimonialsSection() {
  return (
    <section className="py-20 md:py-28 border-b border-outline">
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col gap-12">
        <div className="flex flex-col gap-3 max-w-2xl">
          <span className="font-mono text-xs tracking-wider text-on-crimson-tint uppercase">
            Member Results · Verified Progress
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold text-on-surface tracking-tight text-balance">
            Proven on the Floor
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 border border-outline divide-y md:divide-y-0 md:divide-x divide-outline bg-surface-container-low">
          {TESTIMONIALS.map((item) => (
            <article key={item.id} className="p-8 flex flex-col justify-between gap-8">
              <div className="flex flex-col gap-4">
                <span className="font-headline text-xl font-bold text-primary uppercase tracking-tight tabular-nums">
                  {item.metric}
                </span>
                <p className="font-body text-base text-on-surface leading-relaxed text-pretty">
                  {item.quote}
                </p>
              </div>
              <div className="flex items-center gap-3.5 pt-5 border-t border-outline">
                <ResilientImage
                  src={item.avatarUrl}
                  alt={item.name}
                  fallbackIcon="person"
                  className="w-11 h-11 rounded-full object-cover border border-outline-variant shrink-0"
                />
                <div>
                  <h3 className="font-title text-sm font-semibold text-on-surface">{item.name}</h3>
                  <p className="font-body text-xs text-on-surface-variant">{item.tenure}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
