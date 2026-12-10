interface FooterProps {
  onOpenLegalModal: (type: 'privacy' | 'terms') => void;
}

function WhatsAppIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.11c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.2-1.18-1.57-1.18-3 0-1.43.75-2.13 1.01-2.42.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.15.12.32.02.52-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.35 1.46.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.19-.29.39-.24.66-.14.27.1 1.7.8 1.99.95.29.15.49.22.56.34.07.12.07.7-.17 1.38z" />
    </svg>
  );
}

export function Footer({ onOpenLegalModal }: FooterProps) {
  return (
    <footer id="contact" className="bg-surface py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col gap-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="flex flex-col gap-4">
            <a
              href="#home"
              className="font-headline text-2xl font-extrabold text-on-surface tracking-tight uppercase self-start"
            >
              IRONFORGE
            </a>
            <p className="font-body text-sm text-on-surface-variant max-w-xs leading-relaxed text-pretty">
              Premium strength training, conditioning, and personal coaching built for athletes who
              show up.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://wa.me/13125550194"
                target="_blank"
                rel="noreferrer"
                aria-label="Chat with IRONFORGE on WhatsApp"
                className="w-9 h-9 rounded-sm bg-surface-container-low border border-outline flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:border-primary transition-colors duration-150"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="IRONFORGE on Instagram"
                className="w-9 h-9 rounded-sm bg-surface-container-low border border-outline flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:border-primary transition-colors duration-150"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5a4.25 4.25 0 0 0-4.25-4.25h-8.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zm5.5-2.25a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5z" />
                </svg>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="IRONFORGE on YouTube"
                className="w-9 h-9 rounded-sm bg-surface-container-low border border-outline flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:border-primary transition-colors duration-150"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
                </svg>
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="IRONFORGE on X"
                className="w-9 h-9 rounded-sm bg-surface-container-low border border-outline flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:border-primary transition-colors duration-150"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-3">
            <h3 className="font-title text-base font-semibold text-on-surface">Quick Links</h3>
            <ul className="flex flex-col gap-2.5">
              <li>
                <a
                  href="#memberships"
                  className="font-body text-sm text-on-surface-variant hover:text-on-surface transition-colors"
                >
                  Memberships
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="font-body text-sm text-on-surface-variant hover:text-on-surface transition-colors"
                >
                  Facility
                </a>
              </li>
              <li>
                <a
                  href="#classes"
                  className="font-body text-sm text-on-surface-variant hover:text-on-surface transition-colors"
                >
                  Classes
                </a>
              </li>
              <li>
                <a
                  href="#trainers"
                  className="font-body text-sm text-on-surface-variant hover:text-on-surface transition-colors"
                >
                  Coaches
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  className="font-body text-sm text-on-surface-variant hover:text-on-surface transition-colors"
                >
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div className="flex flex-col gap-3">
            <h3 className="font-title text-base font-semibold text-on-surface">Facility Hours</h3>
            <ul className="flex flex-col gap-2.5">
              <li className="font-body text-sm text-on-surface-variant">
                Members: 24/7 Keycard Access
              </li>
              <li className="font-body text-sm text-on-surface-variant">
                Staffed: Mon–Fri 5 AM – 10 PM
              </li>
              <li className="font-body text-sm text-on-surface-variant">
                Weekends: Sat–Sun 6 AM – 8 PM
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col gap-3">
            <h3 className="font-title text-base font-semibold text-on-surface">Contact</h3>
            <ul className="flex flex-col gap-3">
              <li className="flex items-center gap-2.5 text-on-surface-variant">
                <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                  location_on
                </span>
                <span className="font-body text-sm">740 Foundry Ave, Chicago, IL 60607</span>
              </li>
              <li className="flex items-center gap-2.5 text-on-surface-variant">
                <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                  call
                </span>
                <a
                  href="tel:+13125550194"
                  className="font-body text-sm tabular-nums hover:text-on-surface transition-colors"
                >
                  (312) 555-0194
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-on-surface-variant">
                <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                  mail
                </span>
                <a
                  href="mailto:hello@ironforgegym.com"
                  className="font-body text-sm hover:text-on-surface transition-colors"
                >
                  hello@ironforgegym.com
                </a>
              </li>
              <li className="pt-1">
                <a
                  href="https://wa.me/13125550194"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-sm bg-surface-container-low border border-outline-variant text-on-surface font-label text-xs hover:border-primary transition-colors duration-150"
                >
                  <WhatsAppIcon className="w-4 h-4 text-success shrink-0" />
                  <span>Message on WhatsApp</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-outline flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-sm text-on-surface-variant">
            © 2026 IRONFORGE Athletic Club. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegalModal('privacy')}
              className="font-body text-sm text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegalModal('terms')}
              className="font-body text-sm text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
