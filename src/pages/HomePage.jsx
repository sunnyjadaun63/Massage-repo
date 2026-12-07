import { useState } from 'react';
import { Link } from 'react-router-dom';
import { IMAGES } from '../data/spaData';
import SanctuaryGallerySection from '../components/SanctuaryGallerySection';

const GALLERY_CARDS = [
  {
    id: 'hot-stone',
    category: 'standard',
    duration: '60 / 90 Min',
    title: 'Hot Stone Massage',
    description: 'Heated basalt stones paired with pure plant essential oils.',
    image: IMAGES.hotStone,
    alt: 'Smooth warm basalt hot stones arranged gently along a back on crisp oat linen with eucalyptus leaves',
    to: '/massages/hot-stone',
  },
  {
    id: 'couples-sanctuary',
    category: 'specialty',
    duration: '60 / 90 Min',
    title: 'Couples Sanctuary Massage',
    description: 'Side-by-side customized pressure in a private dual suite.',
    image: IMAGES.couples,
    alt: 'Side-by-side couples massage suite with two matching oat-linen tables, sheer curtains, and ceramic tea cups',
    to: '/massages/couples-sanctuary',
  },
  {
    id: 'vip-anti-aging',
    category: 'clinical',
    duration: '60 Min',
    title: 'Opal VIP Anti-Aging Facial',
    description: 'Peptide infusion, dermaplaning exfoliation, and barrier repair.',
    image: IMAGES.vipFacial,
    alt: 'Minimalist esthetician skincare flat-lay with glass dropper serums, jade facial roller, and warm towel on limestone',
    to: '/facials/vip-anti-aging',
  },
  {
    id: 'prenatal-relief',
    category: 'specialty',
    duration: '60 Min',
    title: 'Prenatal Relief Massage',
    description: 'Cushioned side-lying comfort tailored for expectant mothers.',
    image: IMAGES.prenatal,
    alt: 'Calm prenatal massage setup with plush supportive body pillows, organic cream blankets, and warm herbal tea',
    to: '/massages/prenatal-relief',
  },
];

const GALLERY_TABS = [
  { id: 'all', label: 'All Featured' },
  { id: 'standard', label: 'Standard Massages' },
  { id: 'specialty', label: 'Specialty Massages' },
  { id: 'clinical', label: 'Clinical Facials' },
];

export default function HomePage() {
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleCards =
    activeFilter === 'all'
      ? GALLERY_CARDS
      : GALLERY_CARDS.filter((card) => card.category === activeFilter);

  return (
    <>
      {/* 2. EDITORIAL SPLIT HERO SECTION */}
      <section id="hero" className="bg-surface border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-x grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Column */}
          <div className="lg:col-span-6 py-section-md lg:py-section-lg lg:pr-gutter-xl flex flex-col justify-between gap-gutter-xl lg:border-r lg:border-hairline">
            <div className="flex flex-col gap-gutter-lg">
              <span className="font-label text-label-md uppercase text-terracotta">
                THERAPEUTIC MASSAGE • CLINICAL &amp; BOTANICAL FACIALS
              </span>

              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
                Restorative touch, tailored to every body. Your sanctuary for total renewal.
              </h1>

              <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
                Experience 9 specialized massage modalities and 16 custom skin treatments delivered by licensed therapists and estheticians inside an unhurried botanical lounge.
              </p>

              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                <Link
                  to="/book"
                  className="inline-flex items-center justify-center px-gutter-lg py-3 rounded-full bg-primary text-on-primary border border-primary hover:bg-primary-deep hover:border-primary-deep transition-colors duration-state-change ease-state-change"
                >
                  <span className="font-label text-label-lg">Request an Appointment</span>
                </Link>
                <Link
                  to="/locations"
                  className="inline-flex items-center justify-center px-gutter-lg py-3 rounded-full bg-surface-card text-on-surface border border-hairline hover:bg-surface-mist hover:border-outline transition-colors duration-state-change ease-state-change"
                >
                  <span className="font-label text-label-lg">Find a Location</span>
                </Link>
              </div>
            </div>

            {/* Micro Trust Strip */}
            <div className="pt-gutter-lg border-t border-hairline">
              <p className="font-label text-label-md text-on-surface-muted tabular-nums text-balance">
                Licensed Therapists &amp; Estheticians &nbsp;|&nbsp; Customized Pressure &amp; Formulas &nbsp;|&nbsp; 4.9★ Guest Rated
              </p>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-6 py-gutter-lg lg:py-section-md lg:pl-gutter-xl flex items-center">
            <div className="w-full bg-surface-card border border-hairline rounded p-gutter-sm">
              <img
                src={IMAGES.hero}
                alt="Sunlit private spa treatment suite with oat-linen massage table, oak wood slat walls, basalt stones, and fresh eucalyptus"
                className="w-full aspect-[4/3] object-cover rounded-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. TWO CORE SPA PILLARS */}
      <section id="pillars" className="bg-surface border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-x py-section-md lg:py-section-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md border-b border-hairline pb-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md uppercase text-terracotta">Two Disciplines Under One Roof</span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                Curated Massage &amp; Facial Pillars
              </h2>
            </div>
            <p className="font-body text-body-md text-on-surface-muted max-w-md text-pretty">
              Every session begins with a personal consultation to customize pressure, aromatherapy, and skin formulations.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-stretch">
            {/* Pillar 01 */}
            <article className="bg-surface-card border border-hairline rounded p-gutter-lg flex flex-col justify-between gap-gutter-lg h-full">
              <div className="flex flex-col gap-gutter-md">
                <div className="overflow-hidden rounded-sm border border-hairline">
                  <img
                    src={IMAGES.pillarMassage}
                    alt="Licensed massage therapist performing a soothing Swedish back and shoulder massage with warm botanical oil"
                    className="w-full aspect-[16/10] object-cover"
                  />
                </div>
                <div className="flex flex-col gap-gutter-xs pt-gutter-xs">
                  <span className="font-label text-label-sm uppercase text-terracotta">Pillar 01</span>
                  <h3 className="font-headline text-headline-md text-on-surface-card">
                    Therapeutic Massages (9 Modalities)
                  </h3>
                  <p className="font-body text-body-md text-on-surface-muted text-pretty">
                    Swedish, Deep Tissue, Prenatal, Hot Stone, Couples, Sports, Trigger Point Therapy, and Reflexology tailored to relieve chronic tension, ease stress, and restore circulation.
                  </p>
                </div>
              </div>
              <div className="pt-gutter-md border-t border-hairline">
                <Link
                  to="/massages"
                  className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-primary hover:text-primary-deep transition-colors duration-state-change ease-state-change"
                >
                  Explore All 9 Massages →
                </Link>
              </div>
            </article>

            {/* Pillar 02 */}
            <article className="bg-surface-card border border-hairline rounded p-gutter-lg flex flex-col justify-between gap-gutter-lg h-full">
              <div className="flex flex-col gap-gutter-md">
                <div className="overflow-hidden rounded-sm border border-hairline">
                  <img
                    src={IMAGES.pillarFacial}
                    alt="Esthetician in sage-toned spa attire performing a gentle botanical facial treatment in a bright sunlit suite"
                    className="w-full aspect-[16/10] object-cover"
                  />
                </div>
                <div className="flex flex-col gap-gutter-xs pt-gutter-xs">
                  <span className="font-label text-label-sm uppercase text-terracotta">Pillar 02</span>
                  <h3 className="font-headline text-headline-md text-on-surface-card">
                    Clinical &amp; Botanical Facials (16 Treatments)
                  </h3>
                  <p className="font-body text-body-md text-on-surface-muted text-pretty">
                    From Opal Signature Hydration and VIP Anti-Aging to Dermaplaning, Microdermabrasion, LED Light Therapy, Oxygen Infusion, and Chemical Peels.
                  </p>
                </div>
              </div>
              <div className="pt-gutter-md border-t border-hairline">
                <Link
                  to="/facials"
                  className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-primary hover:text-primary-deep transition-colors duration-state-change ease-state-change"
                >
                  Explore All 16 Facials →
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 4. SIGNATURE TREATMENTS VISUAL GALLERY (4-CARD IMAGE GRID) */}
      <section id="gallery" className="bg-surface-mist border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-x py-section-md lg:py-section-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg border-b border-hairline pb-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md uppercase text-terracotta">Featured Sanctuary Treatments</span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface-mist">
                Signature Modalities &amp; Skin Rituals
              </h2>
            </div>

            {/* Filter Tabs */}
            <div role="tablist" aria-label="Featured treatment categories" className="flex flex-wrap items-center gap-gutter-lg">
              {GALLERY_TABS.map((tab) => {
                const active = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`gal-tab-${tab.id}`}
                    aria-selected={active}
                    tabIndex={active ? 0 : -1}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`pb-2 border-b-2 font-label text-label-lg cursor-pointer transition-colors duration-state-change ease-state-change ${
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
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {visibleCards.map((card) => (
              <Link
                key={card.id}
                to={card.to}
                className="bg-surface-card border border-hairline rounded overflow-hidden flex flex-col justify-between h-full hover:border-outline transition-colors duration-state-change ease-state-change group"
              >
                <div>
                  <img
                    src={card.image}
                    alt={card.alt}
                    className="w-full aspect-[3/4] object-cover border-b border-hairline"
                  />
                  <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm uppercase text-terracotta tabular-nums">
                      {card.duration}
                    </span>
                    <h3 className="font-headline text-title-md text-on-surface-card group-hover:text-primary transition-colors">
                      {card.title}
                    </h3>
                    <p className="font-body text-body-md text-on-surface-muted text-pretty">{card.description}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="flex justify-center pt-gutter-sm">
            <Link
              to="/treatments"
              className="font-label text-label-lg text-primary-deep hover:text-on-surface underline underline-offset-4 transition-colors duration-state-change ease-state-change"
            >
              View Complete 25-Treatment Menu →
            </Link>
          </div>
        </div>
      </section>

      {/* 5. OPAL WELLNESS MEMBERSHIPS */}
      <section id="memberships" className="bg-surface border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-x py-section-md lg:py-section-lg">
          <div className="bg-surface-card border border-primary rounded overflow-hidden">
            {/* Top Split Row */}
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch border-b border-hairline">
              <div className="lg:col-span-6 p-gutter-xl lg:p-section-md flex flex-col justify-center gap-gutter-md">
                <span className="font-label text-label-md uppercase text-primary">OPAL WELLNESS MEMBERSHIPS</span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface-card text-balance">
                  Make self-care a monthly ritual—and save up to 25% on every visit.
                </h2>
                <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
                  Choose one 60- or 90-minute massage or clinical facial every month with automatic credit rollover and shareable family perks.
                </p>
              </div>
              <div className="lg:col-span-6 border-t lg:border-t-0 lg:border-l border-hairline">
                <img
                  src={IMAGES.memberships}
                  alt="Bright architectural relaxation room at Opal Massage Lounge with curved cream boucle chairs, travertine tables, and olive trees"
                  className="w-full h-full aspect-[4/3] object-cover"
                />
              </div>
            </div>

            {/* Bottom 3-Column Benefit Strip */}
            <div className="grid grid-cols-1 md:grid-cols-3 border-b border-hairline">
              <div className="p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-xs border-b md:border-b-0 md:border-r border-hairline">
                <span className="font-label text-label-md text-terracotta">01 / Monthly Rollover Credits</span>
                <p className="font-body text-body-md text-on-surface-muted text-pretty">
                  Unused massage or facial credits roll over automatically every month.
                </p>
              </div>
              <div className="p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-xs border-b md:border-b-0 md:border-r border-hairline">
                <span className="font-label text-label-md text-terracotta">02 / Member Enhancement Rates</span>
                <p className="font-body text-body-md text-on-surface-muted text-pretty">
                  Exclusive member pricing on Dermaplaning, LED Light Therapy, and Hot Stone upgrades.
                </p>
              </div>
              <div className="p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-terracotta">03 / Shareable Family &amp; Guest Passes</span>
                <p className="font-body text-body-md text-on-surface-muted text-pretty">
                  Share rollover credits with family or treat a guest at your locked-in member rate.
                </p>
              </div>
            </div>

            {/* CTA Row */}
            <div className="p-gutter-lg lg:px-gutter-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md bg-surface">
              <p className="font-label text-label-lg text-on-surface tabular-nums">
                Starting at $79 / month &nbsp;•&nbsp; No Long-Term Lock-In
              </p>
              <Link
                to="/memberships"
                className="inline-flex items-center justify-center px-gutter-lg py-3 rounded-full bg-primary text-on-primary border border-primary hover:bg-primary-deep hover:border-primary-deep transition-colors duration-state-change ease-state-change"
              >
                <span className="font-label text-label-lg">Explore Memberships</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. GIFT CERTIFICATES & OWN A SPA */}
      <section id="gift-franchise" className="bg-surface-mist border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-x py-section-md lg:py-section-lg grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-stretch">
          {/* Left Card: Gift Certificates */}
          <article className="bg-surface-card border border-hairline rounded p-gutter-lg flex flex-col justify-between gap-gutter-lg h-full">
            <div className="flex flex-col gap-gutter-md">
              <div className="overflow-hidden rounded-sm border border-hairline">
                <img
                  src={IMAGES.giftCertificates}
                  alt="Overhead flat-lay of an embossed sage-green and cream Opal Massage Lounge gift certificate tied with raw silk ribbon"
                  className="w-full aspect-[16/10] object-cover"
                />
              </div>
              <div className="flex flex-col gap-gutter-xs pt-gutter-xs">
                <span className="font-label text-label-sm uppercase text-terracotta">GIFT CERTIFICATES</span>
                <h3 className="font-headline text-headline-md text-on-surface-card">Give the Gift of Calm</h3>
                <p className="font-body text-body-md text-on-surface-muted text-pretty">
                  Instant digital gift certificates and embossed studio gift boxes for birthdays, anniversaries, and prenatal pampering.
                </p>
              </div>
            </div>
            <div>
              <Link
                to="/gift-certificates"
                className="inline-flex items-center justify-center px-gutter-lg py-3 rounded-full bg-surface-card text-on-surface border border-hairline hover:bg-surface-mist hover:border-outline transition-colors duration-state-change ease-state-change"
              >
                <span className="font-label text-label-lg">Shop Gift Certificates</span>
              </Link>
            </div>
          </article>

          {/* Right Card: Own a Spa */}
          <article className="bg-surface-card border border-hairline rounded p-gutter-lg flex flex-col justify-between gap-gutter-lg h-full">
            <div className="flex flex-col gap-gutter-md">
              <div className="overflow-hidden rounded-sm border border-hairline">
                <img
                  src={IMAGES.ownASpa}
                  alt="Bright modern Opal Massage Lounge reception lobby with fluted oak wood desk and pale sage plaster walls"
                  className="w-full aspect-[16/10] object-cover"
                />
              </div>
              <div className="flex flex-col gap-gutter-xs pt-gutter-xs">
                <span className="font-label text-label-sm uppercase text-terracotta">FRANCHISE OPPORTUNITIES</span>
                <h3 className="font-headline text-headline-md text-on-surface-card">Own an Opal Massage Lounge</h3>
                <p className="font-body text-body-md text-on-surface-muted text-pretty">
                  Partner with a proven therapeutic massage and clinical facial spa model backed by turnkey operations and recurring membership revenue.
                </p>
              </div>
            </div>
            <div>
              <Link
                to="/own-a-spa"
                className="inline-flex items-center justify-center px-gutter-lg py-3 rounded-full bg-surface-card text-on-surface border border-hairline hover:bg-surface-mist hover:border-outline transition-colors duration-state-change ease-state-change"
              >
                <span className="font-label text-label-lg">Explore Own a Spa</span>
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* 7. INSIDE EVERY OPAL SANCTUARY */}
      <SanctuaryGallerySection bgClass="bg-surface" />

      {/* 8. UNHURRIED HOSPITALITY & TEA LOUNGE */}
      <section className="bg-surface-mist border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-x py-section-md lg:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6">
            <div className="bg-surface-card border border-hairline rounded p-gutter-sm">
              <img
                src={IMAGES.herbalTeaLounge}
                alt="Artisanal ceramic teapot and chamomile herbal tea in the Opal sanctuary lounge"
                className="w-full aspect-[4/3] object-cover rounded-sm"
              />
            </div>
          </div>
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase text-terracotta">THE SANCTUARY RITUAL</span>
            <h2 className="font-headline text-headline-lg text-on-surface text-balance">
              Unhurried care from herbal tea arrival to final glow.
            </h2>
            <p className="font-body text-body-lg text-on-surface-muted text-pretty">
              Every appointment includes 15 minutes of pre- and post-session decompression with organic chamomile-tulsi tea, heated oat-linen tables, and customized take-home skin and recovery recommendations.
            </p>
            <div className="flex flex-wrap gap-gutter-md pt-gutter-xs">
              <Link
                to="/book?offer=intro-79"
                className="inline-flex items-center justify-center px-gutter-lg py-3 rounded-full bg-primary text-on-primary border border-primary hover:bg-primary-deep transition-colors"
              >
                <span className="font-label text-label-lg">Claim $79 Intro Visit</span>
              </Link>
              <Link
                to="/treatments"
                className="inline-flex items-center justify-center px-gutter-lg py-3 rounded-full bg-surface-card text-on-surface border border-hairline hover:bg-surface-mist transition-colors"
              >
                <span className="font-label text-label-lg">Browse All 25 Treatments</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
