import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FACIALS, IMAGES, ENHANCEMENTS } from '../data/spaData';
import SanctuaryGallerySection from '../components/SanctuaryGallerySection';

export default function FacialsPage() {
  const [filter, setFilter] = useState('all');

  const filtered =
    filter === 'all' ? FACIALS : FACIALS.filter((f) => f.category === filter);

  return (
    <div className="bg-surface">
      {/* Split Hero */}
      <section className="bg-surface border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-x py-section-md lg:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase text-terracotta">
              PILLAR 02 • 16 CLINICAL &amp; BOTANICAL TREATMENTS
            </span>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              Clinical &amp; Botanical Facial Menu
            </h1>
            <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
              From Opal Signature Hydration and VIP Anti-Aging to Dermaplaning, Microdermabrasion, LED Light Therapy, Oxygen Infusion, and Chemical Peels—calibrated to your skin barrier.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <Link
                to="/book?type=facial"
                className="inline-flex items-center justify-center px-gutter-lg py-3 rounded-full bg-primary text-on-primary border border-primary hover:bg-primary-deep transition-colors"
              >
                <span className="font-label text-label-lg">Book a Facial</span>
              </Link>
              <Link
                to="/treatments"
                className="inline-flex items-center justify-center px-gutter-lg py-3 rounded-full bg-surface-card text-on-surface border border-hairline hover:bg-surface-mist transition-colors"
              >
                <span className="font-label text-label-lg">Full 25-Treatment Menu</span>
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="bg-surface-card border border-hairline rounded p-gutter-sm">
              <img
                src={IMAGES.pillarFacial}
                alt="Esthetician in sage-toned spa attire performing a gentle botanical facial treatment"
                className="w-full aspect-[16/10] object-cover rounded-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filterable 16 Facials Grid */}
      <section className="bg-surface-mist border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-x py-section-md lg:py-section-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-wrap items-center justify-between gap-gutter-md border-b border-hairline pb-gutter-md">
            <div className="flex flex-wrap items-center gap-gutter-lg">
              {[
                { id: 'all', label: 'All 16 Facials' },
                { id: 'botanical', label: 'Botanical & Barrier' },
                { id: 'clinical', label: 'Clinical Resurfacing' },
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
            <Link to="/massages" className="font-label text-label-lg text-primary hover:text-primary-deep">
              Browse 9 Massages →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {filtered.map((f) => (
              <article
                key={f.slug}
                className="bg-surface-card border border-hairline rounded overflow-hidden flex flex-col justify-between h-full"
              >
                <div>
                  <img
                    src={f.image}
                    alt={f.name}
                    className="w-full aspect-[16/10] object-cover border-b border-hairline"
                  />
                  <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-label text-label-sm uppercase text-terracotta tabular-nums">
                        {f.duration}
                      </span>
                      <span className="font-label text-label-sm text-primary tabular-nums">
                        Intro {f.introPrice}
                      </span>
                    </div>
                    <h2 className="font-headline text-headline-sm text-on-surface-card">{f.name}</h2>
                    <p className="font-body text-body-md text-on-surface-muted text-pretty">{f.summary}</p>
                  </div>
                </div>
                <div className="px-gutter-lg py-gutter-md border-t border-hairline flex items-center justify-between">
                  <Link
                    to={`/facials/${f.slug}`}
                    className="font-label text-label-lg text-primary hover:text-primary-deep transition-colors"
                  >
                    View Treatment →
                  </Link>
                  <Link
                    to={`/book?type=facial&treatment=${f.slug}`}
                    className="font-label text-label-md uppercase text-terracotta hover:text-on-surface transition-colors"
                  >
                    Book
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Clinical Apothecary Philosophy */}
      <section className="bg-surface border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-x py-section-md lg:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase text-terracotta">BARRIER-FIRST ESTHETICS</span>
            <h2 className="font-headline text-headline-lg text-on-surface">
              Clinical Precision Meets Botanical Calm
            </h2>
            <p className="font-body text-body-lg text-on-surface-muted text-pretty">
              Rather than stripping your moisture barrier with harsh protocols, our licensed estheticians pair medical-grade modalities—LED phototherapy, hyperbaric oxygen, and diamond microdermabrasion—with ceramides, squalane, and wild-crafted botanicals.
            </p>
            <div className="grid grid-cols-2 gap-gutter-md pt-gutter-xs">
              <div className="bg-surface-mist border border-hairline rounded p-gutter-md">
                <span className="font-label text-label-sm uppercase text-terracotta block">Clinical Tools</span>
                <span className="font-body text-body-md text-on-surface">LED, Dermaplaning, O2 &amp; Peels</span>
              </div>
              <div className="bg-surface-mist border border-hairline rounded p-gutter-md">
                <span className="font-label text-label-sm uppercase text-terracotta block">Clean Actives</span>
                <span className="font-body text-body-md text-on-surface">Peptides, Vitamin C &amp; Ceramides</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-surface-card border border-hairline rounded p-gutter-sm">
              <img
                src={IMAGES.botanicalApothecary}
                alt="Botanical skincare apothecary counter with serums and ceramic bowls"
                className="w-full aspect-[4/3] object-cover rounded-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Facial Add-Ons */}
      <section className="bg-surface-mist border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-x py-section-md lg:py-section-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs border-b border-hairline pb-gutter-lg">
            <span className="font-label text-label-md uppercase text-terracotta">TARGETED SKIN BOOSTS</span>
            <h2 className="font-headline text-headline-lg text-on-surface">Clinical &amp; Sculpting Upgrades</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {ENHANCEMENTS.map((enh) => (
              <article key={enh.name} className="bg-surface-card border border-hairline rounded overflow-hidden">
                <img src={enh.image} alt={enh.name} className="w-full aspect-[16/10] object-cover border-b border-hairline" />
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

      <SanctuaryGallerySection bgClass="bg-surface" />
    </div>
  );
}
