import { useState } from 'react';
import { FAQ_ITEMS } from '../data/gymData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-20 md:py-28 border-b border-outline">
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-5 flex flex-col gap-4">
          <span className="font-mono text-xs tracking-wider text-on-crimson-tint uppercase">
            Questions &amp; Answers
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold text-on-surface tracking-tight text-balance">
            Frequently Asked Questions
          </h2>
          <p className="font-body text-base text-on-surface-variant leading-relaxed text-pretty">
            Everything you need to know about equipment access, coaching onboarding, and flexible
            memberships.
          </p>
        </div>

        <div className="lg:col-span-7 border-t border-b border-outline divide-y divide-outline">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            return (
              <div key={item.id} className="py-5 md:py-6">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                  className="w-full flex items-center justify-between gap-6 text-left group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  <span className="font-headline text-xl md:text-2xl font-bold text-on-surface group-hover:text-primary transition-colors duration-150">
                    {item.question}
                  </span>
                  <span
                    className="material-symbols-outlined text-title-lg text-on-surface-variant group-hover:text-primary shrink-0 transition-colors duration-150"
                    aria-hidden="true"
                  >
                    {isOpen ? 'remove' : 'add'}
                  </span>
                </button>
                {isOpen && (
                  <p
                    id={panelId}
                    className="mt-3 pr-8 font-body text-sm md:text-base text-on-surface-variant leading-relaxed text-pretty"
                  >
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
