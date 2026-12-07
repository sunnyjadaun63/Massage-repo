import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MASSAGES, FACIALS, IMAGES, ENHANCEMENTS } from '../data/spaData';
import SanctuaryGallerySection from '../components/SanctuaryGallerySection';

export default function TreatmentsPage() {
  const [filter, setFilter] = useState('all');

  const allItems = [
    ...MASSAGES.map((m) => ({ ...m, type: 'massage', basePath: '/massages' })),
    ...FACIALS.map((f) => ({ ...f, type: 'facial', basePath: '/facials' })),
  ];

  const items =
    filter === 'all' ? allItems : allItems.filter((item) => item.type === filter);

  return (
    <div className="bg-surface">
      {/* Split Hero with Photography */}
      <section className="bg-surface border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-x py-section-md lg:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase text-terracotta">
              COMPLETE 25-TREATMENT SANCTUARY MENU
            </span>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              9 Therapeutic Massages &amp; 16 Clinical Facials
            </h1>
            <p className="font-body text-body-lg text-on-surface-muted max-w-2xl text-pretty">
              Every ritual is delivered by licensed therapists and estheticians with customized pressure, wild-crafted botanicals, and clinical-grade actives.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <Link
                to="/book"
                className="inline-flex items-center justify-center px-gutter-lg py-3 rounded-full bg-primary text-on-primary border border-primary hover:bg-primary-deep transition-colors"
              >
                <span className="font-label text-label-lg">Request an Appointment</span>
              </Link>
              <Link
                to="/memberships"
                className="inline-flex items-center justify-center px-gutter-lg py-3 rounded-full bg-surface-card text-on-surface border border-hairline hover:bg-surface-mist transition-colors"
              >
                <span className="font-label text-label-lg">Explore $79/mo Membership</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-gutter-md">
            <div className="bg-surface-card border border-hairline rounded p-gutter-xs">
              <img
                src={IMAGES.pillarMassage}
                alt="Therapeutic massage modality"
                className="w-full aspect-[4/5] object-cover rounded-sm"
              />
            </div>
            <div className="bg-surface-card border border-hairline rounded p-gutter-xs mt-gutter-lg">
              <img
                src={IMAGES.facialSculpting}
                alt="Clinical and botanical facial sculpting"
                className="w-full aspect-[4/5] object-cover rounded-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar + 25-Treatment Photo Grid */}
      <section className="bg-surface-mist border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-x py-section-md lg:py-section-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-wrap items-center justify-between gap-gutter-lg border-b border-hairline pb-gutter-md">
            <div className="flex flex-wrap items-center gap-gutter-lg">
              {[
                { id: 'all', label: 'All 25 Treatments' },
                { id: 'massage', label: '9 Therapeutic Massages' },
                { id: 'facial', label: '16 Clinical & Botanical Facials' },
              ].map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`pb-2 border-b-2 font-label text-label-lg transition-colors ${
                      active
                        ? 'border-terracotta-warm text-on-surface'
                        : 'border-transparent text-on-surface-muted hover:text-on-surface'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
            <span className="font-label text-label-md text-on-surface-muted tabular-nums">
              Showing {items.length} Treatments
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {items.map((item) => (
              <article
                key={`${item.type}-${item.slug}`}
                className="bg-surface-card border border-hairline rounded overflow-hidden flex flex-col justify-between h-full"
              >
                <div>
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full aspect-[16/10] object-cover border-b border-hairline"
                  />
                  <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span className="font-label text-label-sm uppercase text-terracotta">
                        {item.type === 'massage' ? 'Massage' : 'Facial'}
                      </span>
                      <span className="font-label text-label-sm text-on-surface-muted tabular-nums">
                        {item.duration}
                      </span>
                    </div>
                    <h2 className="font-headline text-headline-sm text-on-surface-card">{item.name}</h2>
                    <p className="font-body text-body-md text-on-surface-muted text-pretty">{item.summary}</p>
                  </div>
                </div>

                <div className="px-gutter-lg py-gutter-md border-t border-hairline flex items-center justify-between gap-gutter-sm">
                  <div className="flex flex-col">
                    <span className="font-label text-label-sm uppercase text-on-surface-muted">Intro / Member</span>
                    <span className="font-label text-label-lg text-on-surface tabular-nums">
                      {item.introPrice} <span className="text-on-surface-muted font-normal">/ std {item.standardPrice}</span>
                    </span>
                  </div>
                  <Link
                    to={`${item.basePath}/${item.slug}`}
                    className="font-label text-label-lg text-primary hover:text-primary-deep transition-colors"
                  >
                    Details →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Curated Enhancements */}
      <section className="bg-surface border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-x py-section-md lg:py-section-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs border-b border-hairline pb-gutter-lg">
            <span className="font-label text-label-md uppercase text-terracotta">PAIR WITH ANY RITUAL</span>
            <h2 className="font-headline text-headline-lg text-on-surface">
              Popular Treatment Enhancements
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {ENHANCEMENTS.map((enh) => (
              <article key={enh.name} className="bg-surface-card border border-hairline rounded overflow-hidden flex flex-col">
                <img
                  src={enh.image}
                  alt={enh.name}
                  className="w-full aspect-[16/10] object-cover border-b border-hairline"
                />
                <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm uppercase text-terracotta tabular-nums">
                    {enh.duration} • Member {enh.memberPrice}
                  </span>
                  <h3 className="font-headline text-headline-sm text-on-surface">{enh.name}</h3>
                  <p className="font-body text-body-md text-on-surface-muted">{enh.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <SanctuaryGallerySection bgClass="bg-surface-mist" />

      {/* Bottom Membership Callout */}
      <section className="bg-surface">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-x py-section-md lg:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6">
            <div className="bg-surface-card border border-hairline rounded p-gutter-sm">
              <img
                src={IMAGES.memberships}
                alt="Opal Wellness Memberships lounge"
                className="w-full aspect-[16/10] object-cover rounded-sm"
              />
            </div>
          </div>
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase text-primary">OPAL WELLNESS MEMBERSHIPS</span>
            <h2 className="font-headline text-headline-lg text-on-surface">
              Save up to 25% across every massage and facial all year long.
            </h2>
            <p className="font-body text-body-lg text-on-surface-muted">
              Starting at $79/month with automatic credit rollover and shareable guest passes.
            </p>
            <div>
              <Link
                to="/memberships"
                className="inline-flex items-center justify-center px-gutter-lg py-3 rounded-full bg-primary text-on-primary border border-primary hover:bg-primary-deep transition-colors"
              >
                <span className="font-label text-label-lg">Explore Membership Plans</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
