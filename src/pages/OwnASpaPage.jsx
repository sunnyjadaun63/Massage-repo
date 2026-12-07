import { useState } from 'react';
import { IMAGES } from '../data/spaData';
import SanctuaryGallerySection from '../components/SanctuaryGallerySection';

const ROADMAP = [
  {
    phase: 'Phase 01',
    title: 'Territory & Real Estate Underwriting',
    detail: 'Demographic modeling, retail co-tenancy selection, and letter-of-intent negotiation for 2,600–3,400 sq ft lifestyle studios.',
  },
  {
    phase: 'Phase 02',
    title: 'Architectural Millwork & Acoustic Build',
    detail: 'Turnkey specification packages for fluted oak desks, pale sage limewash plaster, circadian lighting, and acoustic suite walls.',
  },
  {
    phase: 'Phase 03',
    title: 'Opal Academy Therapist Onboarding',
    detail: 'Hands-on certification across all 9 therapeutic massage modalities, 16 clinical facial protocols, and hospitality standards.',
  },
  {
    phase: 'Phase 04',
    title: 'Founding Member Pre-Sale & Grand Opening',
    detail: 'Digital launch campaigns building recurring $79–$158/mo founding memberships before doors open.',
  },
];

export default function OwnASpaPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [market, setMarket] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-surface">
      {/* Section 1: Hero */}
      <section className="border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-x py-section-md lg:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase text-terracotta">FRANCHISE OPPORTUNITIES</span>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              Own an Opal Massage Lounge
            </h1>
            <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
              Partner with a modern therapeutic massage and clinical facial spa model built on serene architectural design, turnkey operations, and predictable recurring membership revenue.
            </p>
            <div className="pt-gutter-xs">
              <a
                href="#inquiry"
                className="inline-flex items-center justify-center px-gutter-lg py-3 rounded-full bg-primary text-on-primary border border-primary hover:bg-primary-deep transition-colors"
              >
                <span className="font-label text-label-lg">Request Franchise Dossier</span>
              </a>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="bg-surface-card border border-hairline rounded p-gutter-sm">
              <img
                src={IMAGES.ownASpa}
                alt="Bright modern Opal Massage Lounge reception lobby with fluted oak wood desk"
                className="w-full aspect-[16/10] object-cover rounded-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: 3 Business Pillars */}
      <section className="bg-surface-mist border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-x py-section-md lg:py-section-lg grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          <div className="bg-surface-card border border-hairline rounded p-gutter-xl flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-terracotta">01 / Dual-Revenue Engine</span>
            <h2 className="font-headline text-headline-sm text-on-surface">25 Core Services + Memberships</h2>
            <p className="font-body text-body-md text-on-surface-muted">
              Combine high-frequency 60-minute massage visits with clinical skin resurfacing upgrades and monthly membership continuity.
            </p>
          </div>
          <div className="bg-surface-card border border-hairline rounded p-gutter-xl flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-terracotta">02 / Architectural Turnkey Build</span>
            <h2 className="font-headline text-headline-sm text-on-surface">Site Selection &amp; Studio Design</h2>
            <p className="font-body text-body-md text-on-surface-muted">
              Guided real estate underwriting, acoustic suite engineering, oat-linen millwork specs, and pre-opening therapist recruitment.
            </p>
          </div>
          <div className="bg-surface-card border border-hairline rounded p-gutter-xl flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-terracotta">03 / Clinical &amp; Botanical Training</span>
            <h2 className="font-headline text-headline-sm text-on-surface">Opal Academy Onboarding</h2>
            <p className="font-body text-body-md text-on-surface-muted">
              Standardized protocols for all 9 massage modalities and 16 facials alongside boutique retail apothecary merchandising.
            </p>
          </div>
        </div>
      </section>

      {/* Section 3: Architectural Gallery */}
      <SanctuaryGallerySection
        eyebrow="STUDIO BLUEPRINT"
        title="Designed for Acoustic Calm & Suite Utilization"
        bgClass="bg-surface"
      />

      {/* Section 4: 4-Phase Opening Roadmap */}
      <section className="bg-surface-mist border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-x py-section-md lg:py-section-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs border-b border-hairline pb-gutter-lg">
            <span className="font-label text-label-md uppercase text-terracotta">OPENING TIMELINE</span>
            <h2 className="font-headline text-headline-lg text-on-surface">From Territory Award to Opening Day</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            {ROADMAP.map((r) => (
              <div key={r.phase} className="bg-surface-card border border-hairline rounded p-gutter-lg flex flex-col gap-gutter-sm">
                <span className="font-label text-label-sm uppercase text-terracotta">{r.phase}</span>
                <h3 className="font-headline text-headline-sm text-on-surface">{r.title}</h3>
                <p className="font-body text-body-md text-on-surface-muted">{r.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Inquiry Form with Side Photo */}
      <section id="inquiry" className="bg-surface">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-x py-section-md lg:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-5">
            <div className="bg-surface-card border border-hairline rounded p-gutter-sm">
              <img
                src={IMAGES.memberships}
                alt="Opal Massage Lounge relaxation area"
                className="w-full aspect-[4/5] object-cover rounded-sm"
              />
            </div>
          </div>

          <div className="lg:col-span-7 bg-surface-card border border-hairline rounded p-gutter-xl">
            {submitted ? (
              <div className="flex flex-col gap-gutter-md">
                <span className="font-label text-label-md uppercase text-primary">FRANCHISE DOSSIER REQUESTED</span>
                <h2 className="font-headline text-headline-lg text-on-surface">
                  Thank you, {name || 'Partner'}.
                </h2>
                <p className="font-body text-body-lg text-on-surface-muted">
                  Our Sanctuary Development team has logged your territory inquiry{market ? ` for ${market}` : ''} and will send the Opal Franchise Disclosure Overview to {email}.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="inline-flex items-center justify-center px-gutter-lg py-3 rounded-full bg-primary text-on-primary self-start"
                >
                  <span className="font-label text-label-lg">Submit Another Inquiry</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-lg">
                <div className="flex flex-col gap-gutter-xs border-b border-hairline pb-gutter-md">
                  <span className="font-label text-label-sm uppercase text-terracotta">Request Franchise Dossier</span>
                  <h2 className="font-headline text-headline-md text-on-surface">
                    Inquire About Territory Availability
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-md text-on-surface">Full Name</span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jordan Ellis"
                      className="rounded border-hairline bg-surface text-on-surface focus:border-primary focus:ring-primary"
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-md text-on-surface">Email Address</span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="jordan@example.com"
                      className="rounded border-hairline bg-surface text-on-surface focus:border-primary focus:ring-primary"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-on-surface">Target City or Metropolitan Market</span>
                  <input
                    type="text"
                    required
                    value={market}
                    onChange={(e) => setMarket(e.target.value)}
                    placeholder="e.g., Nashville, TN or Raleigh, NC"
                    className="rounded border-hairline bg-surface text-on-surface focus:border-primary focus:ring-primary"
                  />
                </label>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center px-gutter-lg py-3 rounded-full bg-primary text-on-primary border border-primary hover:bg-primary-deep transition-colors self-start"
                >
                  <span className="font-label text-label-lg">Request Franchise Overview</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
