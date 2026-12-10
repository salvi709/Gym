import { HERO_IMAGE_URL } from '../data/gymData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onOpenModal: (planName: string) => void;
}

export function HeroSection({ onOpenModal }: HeroSectionProps) {
  return (
    <section id="home" className="relative overflow-hidden border-b border-outline">
      <div className="absolute inset-0">
        <ResilientImage
          src={HERO_IMAGE_URL}
          alt="Athlete gripping a loaded barbell in a dark strength training facility"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/90 to-surface/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-surface/55" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 pt-20 pb-16 md:pt-28 md:pb-24 lg:pt-36 lg:pb-28">
        <div className="max-w-2xl flex flex-col gap-6">
          <p className="font-mono text-xs tracking-wider text-on-crimson-tint uppercase">
            West Loop, Chicago · Open 24/7
          </p>

          <h1 className="font-display text-[44px] leading-[48px] md:text-[68px] md:leading-[70px] font-extrabold text-on-surface tracking-tight text-balance">
            Transform Your Body. Own Your Strength.
          </h1>

          <p className="font-body text-base md:text-lg text-on-surface-variant max-w-xl leading-relaxed text-pretty">
            Competition-grade calibrated steel, 18 Olympic lifting racks, and coach-led
            programming built for measurable progression.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#memberships"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm bg-primary text-on-primary font-label text-sm hover:bg-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>View Memberships</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </a>

            <button
              type="button"
              onClick={() => onOpenModal('7-Day Free Trial')}
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-sm bg-surface/75 text-on-surface border border-outline-variant font-label text-sm hover:border-primary hover:bg-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Book Free Trial
            </button>
          </div>
        </div>

        {/* Full-Width Architectural Metrics Bar */}
        <div className="mt-14 pt-8 border-t border-outline grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl">
          <div className="flex flex-col gap-1">
            <span className="font-headline text-3xl font-extrabold text-on-surface tabular-nums">
              18
            </span>
            <span className="font-body text-sm text-on-surface-variant">
              Competition Power Racks
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-headline text-3xl font-extrabold text-on-surface tabular-nums">
              45+
            </span>
            <span className="font-body text-sm text-on-surface-variant">
              Coach-Led Weekly Classes
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-headline text-3xl font-extrabold text-on-surface tabular-nums">
              14 max
            </span>
            <span className="font-body text-sm text-on-surface-variant">
              Athletes Per Class
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-headline text-3xl font-extrabold text-on-surface tabular-nums">
              24/7
            </span>
            <span className="font-body text-sm text-on-surface-variant">
              Keycard Floor Access
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
