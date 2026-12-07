import { Link } from 'react-router-dom';
import { MASSAGES, FACIALS } from '../data/spaData';

const FOOTER_FACIALS = [
  { label: 'Signature Facial', slug: 'opal-signature' },
  { label: 'VIP Anti-Aging', slug: 'vip-anti-aging' },
  { label: 'Dermaplaning', slug: 'dermaplaning' },
  { label: 'Microdermabrasion', slug: 'microdermabrasion' },
  { label: 'LED Light Therapy', slug: 'led-light-therapy' },
  { label: 'Chemical Peel', slug: 'chemical-peel' },
  { label: 'Oxygen Infusion', slug: 'oxygen-infusion' },
  { label: "Gentlemen's Facial", slug: 'gentlemens-executive' },
];

export default function Footer() {
  return (
    <footer id="footer" className="bg-surface border-t border-hairline">
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-x py-section-md grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
        {/* Col 1: Brand Statement & Social Icons */}
        <div className="md:col-span-4 flex flex-col gap-gutter-md">
          <Link to="/" className="inline-flex items-center gap-gutter-sm">
            <svg
              className="w-4 h-4 text-primary shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <path
                d="M12 21c-4.5-3.2-7-7.4-7-12 0-2.5 1-4.8 2.8-6.4C9.6 4.2 12 7.2 12 11c0-3.8 2.4-6.8 4.2-8.4C18 4.2 19 6.5 19 9c0 4.6-2.5 8.8-7 12Z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path d="M12 11v10" strokeLinecap="round" />
            </svg>
            <span className="font-headline text-headline-sm uppercase tracking-wider text-on-surface">
              OPAL MASSAGE LOUNGE
            </span>
          </Link>
          <p className="font-body text-body-md text-on-surface-muted max-w-sm text-pretty">
            A premier therapeutic day spa and clinical facial sanctuary rooted in unhurried restorative care and botanical formulations.
          </p>
          <div className="flex items-center gap-gutter-sm pt-gutter-xs">
            <Link
              to="/treatments"
              aria-label="Gallery and Treatments"
              className="w-9 h-9 rounded-full border border-hairline bg-surface-card inline-flex items-center justify-center text-on-surface-muted hover:text-primary hover:border-primary transition-colors duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                photo_camera
              </span>
            </Link>
            <Link
              to="/locations"
              aria-label="Locations"
              className="w-9 h-9 rounded-full border border-hairline bg-surface-card inline-flex items-center justify-center text-on-surface-muted hover:text-primary hover:border-primary transition-colors duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                location_on
              </span>
            </Link>
            <Link
              to="/book"
              aria-label="Book or Contact"
              className="w-9 h-9 rounded-full border border-hairline bg-surface-card inline-flex items-center justify-center text-on-surface-muted hover:text-primary hover:border-primary transition-colors duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                mail
              </span>
            </Link>
          </div>
        </div>

        {/* Col 2: Massages (9) */}
        <div className="md:col-span-3 flex flex-col gap-gutter-xs">
          <Link to="/massages" className="font-label text-label-sm uppercase text-terracotta mb-1 hover:text-on-surface">
            Massages
          </Link>
          {MASSAGES.map((m) => (
            <Link
              key={m.slug}
              to={`/massages/${m.slug}`}
              className="font-body text-body-md text-on-surface-muted hover:text-on-surface transition-colors"
            >
              {m.shortName}
            </Link>
          ))}
        </div>

        {/* Col 3: Facials (8) */}
        <div className="md:col-span-3 flex flex-col gap-gutter-xs">
          <Link to="/facials" className="font-label text-label-sm uppercase text-terracotta mb-1 hover:text-on-surface">
            Facials
          </Link>
          {FOOTER_FACIALS.map((f) => {
            const exists = FACIALS.some((item) => item.slug === f.slug);
            return (
              <Link
                key={f.slug}
                to={exists ? `/facials/${f.slug}` : '/facials'}
                className="font-body text-body-md text-on-surface-muted hover:text-on-surface transition-colors"
              >
                {f.label}
              </Link>
            );
          })}
        </div>

        {/* Col 4: Company & Locations */}
        <div className="md:col-span-2 flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm uppercase text-terracotta mb-1">Company &amp; Locations</span>
          <Link to="/memberships" className="font-body text-body-md text-on-surface-muted hover:text-on-surface">
            Memberships
          </Link>
          <Link to="/gift-certificates" className="font-body text-body-md text-on-surface-muted hover:text-on-surface">
            Gift Certificates
          </Link>
          <Link to="/own-a-spa" className="font-body text-body-md text-on-surface-muted hover:text-on-surface">
            Own a Spa
          </Link>
          <Link to="/locations" className="font-body text-body-md text-on-surface-muted hover:text-on-surface">
            Find a Location
          </Link>
          <Link to="/book" className="font-body text-body-md text-on-surface-muted hover:text-on-surface">
            Book Now
          </Link>
        </div>
      </div>

      <div className="border-t border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-x py-gutter-md flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
          <span className="font-body text-body-md text-on-surface-muted">
            © 2026 Opal Massage Lounge. All rights reserved.
          </span>
          <span className="font-body text-body-md text-on-surface-muted flex flex-wrap items-center gap-2">
            <Link to="/legal/privacy" className="hover:text-on-surface transition-colors">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link to="/legal/terms" className="hover:text-on-surface transition-colors">
              Terms &amp; Conditions
            </Link>
            <span>•</span>
            <Link to="/legal/accessibility" className="hover:text-on-surface transition-colors">
              Accessibility
            </Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
