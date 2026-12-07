import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MASSAGES, IMAGES, ENHANCEMENTS } from '../data/spaData';
import SanctuaryGallerySection from '../components/SanctuaryGallerySection';

export default function MassagesPage() {
  const [filter, setFilter] = useState('all');

  const filtered =
    filter === 'all' ? MASSAGES : MASSAGES.filter((m) => m.category === filter);

  return (
    <div className="bg-surface">
      {/* Split Hero */}
      <section className="bg-surface border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-x py-section-md lg:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase text-terracotta">
              PILLAR 01 • 9 THERAPEUTIC MODALITIES
            </span>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              Therapeutic Massage Menu
            </h1>
            <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
              From calming Swedish effleurage and heated basalt stones to precision Trigger Point and Prenatal care, every 60- or 90-minute session begins with a tailored pressure consultation.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <Link
                to="/book?type=massage"
                className="inline-flex items-center justify-center px-gutter-lg py-3 rounded-full bg-primary text-on-primary border border-primary hover:bg-primary-deep transition-colors"
              >
                <span className="font-label text-label-lg">Book a Massage</span>
              </Link>
              <Link
                to="/memberships"
                className="inline-flex items-center justify-center px-gutter-lg py-3 rounded-full bg-surface-card text-on-surface border border-hairline hover:bg-surface-mist transition-colors"
              >
                <span className="font-label text-label-lg">$79/mo Membership</span>
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="bg-surface-card border border-hairline rounded p-gutter-sm">
              <img
                src={IMAGES.pillarMassage}
                alt="Licensed massage therapist performing a soothing Swedish back and shoulder massage"
                className="w-full aspect-[16/10] object-cover rounded-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filterable 9 Modalities Grid */}
      <section className="bg-surface-mist border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-x py-section-md lg:py-section-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-wrap items-center justify-between gap-gutter-md border-b border-hairline pb-gutter-md">
            <div className="flex flex-wrap items-center gap-gutter-lg">
              {[
                { id: 'all', label: 'All 9 Modalities' },
                { id: 'standard', label: 'Standard & Thermal' },
                { id: 'specialty', label: 'Specialty & Recovery' },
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
            <Link to="/facials" className="font-label text-label-lg text-primary hover:text-primary-deep">
              Browse 16 Facials →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {filtered.map((m) => (
              <article
                key={m.slug}
                className="bg-surface-card border border-hairline rounded overflow-hidden flex flex-col justify-between h-full"
              >
                <div>
                  <img
                    src={m.image}
                    alt={m.name}
                    className="w-full aspect-[16/10] object-cover border-b border-hairline"
                  />
                  <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-label text-label-sm uppercase text-terracotta tabular-nums">
                        {m.duration}
                      </span>
                      <span className="font-label text-label-sm text-primary tabular-nums">
                        Intro {m.introPrice}
                      </span>
                    </div>
                    <h2 className="font-headline text-headline-sm text-on-surface-card">{m.name}</h2>
                    <p className="font-body text-body-md text-on-surface-muted text-pretty">{m.summary}</p>
                  </div>
                </div>
                <div className="px-gutter-lg py-gutter-md border-t border-hairline flex items-center justify-between">
                  <Link
                    to={`/massages/${m.slug}`}
                    className="font-label text-label-lg text-primary hover:text-primary-deep transition-colors"
                  >
                    View Modality →
                  </Link>
                  <Link
                    to={`/book?type=massage&treatment=${m.slug}`}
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

      {/* Pressure Consultation & Bodywork Standards */}
      <section className="bg-surface border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-x py-section-md lg:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6">
            <div className="bg-surface-card border border-hairline rounded p-gutter-sm">
              <img
                src={IMAGES.sportsRecovery}
                alt="Therapist performing customized sports recovery and assisted stretching"
                className="w-full aspect-[4/3] object-cover rounded-sm"
              />
            </div>
          </div>
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase text-terracotta">THE OPAL STANDARD</span>
            <h2 className="font-headline text-headline-lg text-on-surface">
              Every Body, Every Pressure Scale
            </h2>
            <p className="font-body text-body-lg text-on-surface-muted text-pretty">
              Whether you need delicate lymphatic relaxation or deep trigger-point release after marathon training, your therapist adapts tempo, thermal basalt heat, and warm botanical oil blends throughout your session.
            </p>
            <div className="grid grid-cols-3 gap-gutter-sm pt-gutter-xs">
              <div className="bg-surface-mist border border-hairline rounded p-gutter-md">
                <span className="font-label text-label-sm uppercase text-terracotta block">Level 1–2</span>
                <span className="font-body text-body-md text-on-surface">Light Calm</span>
              </div>
              <div className="bg-surface-mist border border-hairline rounded p-gutter-md">
                <span className="font-label text-label-sm uppercase text-terracotta block">Level 3</span>
                <span className="font-body text-body-md text-on-surface">Balanced Melt</span>
              </div>
              <div className="bg-surface-mist border border-hairline rounded p-gutter-md">
                <span className="font-label text-label-sm uppercase text-terracotta block">Level 4–5</span>
                <span className="font-body text-body-md text-on-surface">Deep Fascia</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Massage Enhancements */}
      <section className="bg-surface-mist border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-x py-section-md lg:py-section-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs border-b border-hairline pb-gutter-lg">
            <span className="font-label text-label-md uppercase text-terracotta">ADD-ON RITUALS</span>
            <h2 className="font-headline text-headline-lg text-on-surface">Massage Enhancements</h2>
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
