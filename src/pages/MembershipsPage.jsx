import { Link } from 'react-router-dom';
import { IMAGES, MEMBERSHIP_TIERS, ENHANCEMENTS } from '../data/spaData';
import SanctuaryGallerySection from '../components/SanctuaryGallerySection';

const MEMBERSHIP_FAQS = [
  {
    q: 'Do unused monthly credits expire?',
    a: 'Never while your membership is active. Any unused 60- or 90-minute credit rolls over automatically to the next month, and can even be shared with a family member or guest.',
  },
  {
    q: 'Can I switch between Massages and Facials each month?',
    a: 'Yes! Your monthly credit is completely flexible across both therapeutic massages and signature or clinical facials.',
  },
  {
    q: 'Is there an annual contract or cancellation fee?',
    a: 'No long-term lock-in. You may pause during travel or cancel anytime with 30 days notice.',
  },
];

export default function MembershipsPage() {
  return (
    <div className="bg-surface">
      {/* Section 1: Split Overview */}
      <section className="border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-x py-section-md lg:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase text-primary">OPAL WELLNESS MEMBERSHIPS</span>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              Make self-care a monthly ritual—and save up to 25% on every visit.
            </h1>
            <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
              Choose one 60- or 90-minute therapeutic massage or clinical facial every month with automatic credit rollover, locked-in enhancement rates, and shareable family passes.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <a
                href="#plans"
                className="inline-flex items-center justify-center px-gutter-lg py-3 rounded-full bg-primary text-on-primary border border-primary hover:bg-primary-deep transition-colors"
              >
                <span className="font-label text-label-lg">Compare Plans</span>
              </a>
              <Link
                to="/book?membership=essential-ritual"
                className="inline-flex items-center justify-center px-gutter-lg py-3 rounded-full bg-surface-card text-on-surface border border-hairline hover:bg-surface-mist transition-colors"
              >
                <span className="font-label text-label-lg">Join In-Spa or Online</span>
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="bg-surface-card border border-hairline rounded p-gutter-sm">
              <img
                src={IMAGES.memberships}
                alt="Bright architectural relaxation room at Opal Massage Lounge"
                className="w-full aspect-[4/3] object-cover rounded-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: 3-Column Benefit Strip */}
      <section className="bg-surface-mist border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-x py-section-md">
          <div className="grid grid-cols-1 md:grid-cols-3 bg-surface-card border border-hairline rounded divide-y md:divide-y-0 md:divide-x divide-hairline">
            <div className="p-gutter-xl flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-terracotta">01 / Monthly Rollover Credits</span>
              <p className="font-body text-body-md text-on-surface-muted">
                Unused massage or facial credits roll over automatically every month—never lose a session during busy travel seasons.
              </p>
            </div>
            <div className="p-gutter-xl flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-terracotta">02 / Member Enhancement Rates</span>
              <p className="font-body text-body-md text-on-surface-muted">
                Exclusive member pricing on Dermaplaning, LED Light Therapy, Oxygen Infusion, and Hot Stone upgrades.
              </p>
            </div>
            <div className="p-gutter-xl flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-terracotta">03 / Shareable Family &amp; Guest Passes</span>
              <p className="font-body text-body-md text-on-surface-muted">
                Share rollover credits with family or bring a guest at your locked-in member rate at any Opal Sanctuary location.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Membership Plans with Photos */}
      <section id="plans" className="bg-surface border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-x py-section-md lg:py-section-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs border-b border-hairline pb-gutter-lg">
            <span className="font-label text-label-md uppercase text-terracotta">Flexible Monthly Plans</span>
            <h2 className="font-headline text-headline-lg text-on-surface">
              Choose Your Sanctuary Cadence
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {MEMBERSHIP_TIERS.map((tier, idx) => (
              <article
                key={tier.id}
                className={`bg-surface-card rounded overflow-hidden flex flex-col justify-between border ${
                  idx === 1 ? 'border-primary' : 'border-hairline'
                }`}
              >
                <div>
                  <img
                    src={tier.image}
                    alt={tier.name}
                    className="w-full aspect-[16/10] object-cover border-b border-hairline"
                  />
                  <div className="p-gutter-xl flex flex-col gap-gutter-md">
                    <div className="flex flex-col gap-gutter-xs border-b border-hairline pb-gutter-md">
                      <span className="font-label text-label-sm uppercase text-terracotta">{tier.highlight}</span>
                      <h3 className="font-headline text-headline-md text-on-surface">{tier.name}</h3>
                      <div className="flex items-baseline gap-2 pt-1">
                        <span className="font-display text-headline-lg text-on-surface tabular-nums">
                          {tier.price}
                        </span>
                        <span className="font-body text-body-md text-on-surface-muted">/ {tier.cadence}</span>
                      </div>
                    </div>
                    <p className="font-body text-body-md text-on-surface-muted">{tier.summary}</p>
                    <ul className="flex flex-col gap-gutter-sm">
                      {tier.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-gutter-sm font-body text-body-md text-on-surface">
                          <span className="material-symbols-outlined text-primary text-base mt-0.5" aria-hidden="true">
                            check_circle
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-gutter-xl pb-gutter-xl">
                  <Link
                    to={`/book?membership=${tier.id}`}
                    className={`w-full inline-flex items-center justify-center px-gutter-lg py-3 rounded-full border transition-colors ${
                      idx === 1
                        ? 'bg-primary text-on-primary border-primary hover:bg-primary-deep'
                        : 'bg-surface-card text-on-surface border-hairline hover:bg-surface-mist hover:border-outline'
                    }`}
                  >
                    <span className="font-label text-label-lg">Select {tier.name}</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Member-Only Enhancement Privileges */}
      <section className="bg-surface-mist border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-x py-section-md lg:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-5">
            <div className="bg-surface-card border border-hairline rounded p-gutter-sm">
              <img
                src={IMAGES.clinicalLedFacial}
                alt="Member receiving clinical LED light therapy enhancement"
                className="w-full aspect-[4/3] object-cover rounded-sm"
              />
            </div>
          </div>
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase text-terracotta">MEMBER ENHANCEMENT RATES</span>
            <h2 className="font-headline text-headline-lg text-on-surface">
              Upgrade Any Visit at Locked-In Member Savings
            </h2>
            <div className="bg-surface-card border border-hairline rounded divide-y divide-hairline">
              {ENHANCEMENTS.map((enh) => (
                <div key={enh.name} className="p-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="font-headline text-title-md text-on-surface">{enh.name}</div>
                    <div className="font-body text-body-md text-on-surface-muted">{enh.description}</div>
                  </div>
                  <div className="shrink-0 text-right">
                    <span className="font-label text-label-lg text-primary tabular-nums">{enh.memberPrice}</span>
                    <span className="font-body text-body-md text-on-surface-muted ml-2 line-through tabular-nums">
                      {enh.standardPrice}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Sanctuary Gallery */}
      <SanctuaryGallerySection bgClass="bg-surface" />

      {/* Section 6: Member FAQ */}
      <section className="bg-surface-mist">
        <div className="max-w-4xl mx-auto px-gutter-lg lg:px-page-x py-section-md lg:py-section-lg flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs border-b border-hairline pb-gutter-md">
            <span className="font-label text-label-md uppercase text-terracotta">MEMBERSHIP QUESTIONS</span>
            <h2 className="font-headline text-headline-lg text-on-surface">Simple, Transparent Terms</h2>
          </div>
          {MEMBERSHIP_FAQS.map((faq) => (
            <div key={faq.q} className="bg-surface-card border border-hairline rounded p-gutter-lg flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-headline-sm text-on-surface">{faq.q}</h3>
              <p className="font-body text-body-md text-on-surface-muted">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
