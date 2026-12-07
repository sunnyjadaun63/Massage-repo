import { useState } from 'react';
import { Link } from 'react-router-dom';
import { LOCATIONS, IMAGES } from '../data/spaData';
import SanctuaryGallerySection from '../components/SanctuaryGallerySection';

export default function LocationsPage() {
  const [query, setQuery] = useState('');

  const filtered = LOCATIONS.filter(
    (loc) =>
      loc.name.toLowerCase().includes(query.toLowerCase()) ||
      loc.city.toLowerCase().includes(query.toLowerCase()) ||
      loc.address.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="bg-surface">
      {/* Section 1: Hero */}
      <section className="bg-surface border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-x py-section-md lg:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase text-terracotta">SANCTUARY STUDIOS</span>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              Find an Opal Massage Lounge
            </h1>
            <p className="font-body text-body-lg text-on-surface-muted max-w-2xl text-pretty">
              Each studio features acoustically insulated treatment suites, heated oat-linen tables, private couples sanctuaries, and our signature botanical tea lounge.
            </p>
            <div className="max-w-md pt-gutter-xs">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by city, neighborhood, or ZIP..."
                aria-label="Search sanctuary locations"
                className="w-full rounded-full border-hairline bg-surface-card px-gutter-lg py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:ring-primary"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-surface-card border border-hairline rounded p-gutter-sm">
              <img
                src={IMAGES.locationsHero}
                alt="Opal Massage Lounge private treatment suite"
                className="w-full aspect-[16/10] object-cover rounded-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Studio Cards */}
      <section className="bg-surface-mist border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-x py-section-md lg:py-section-lg flex flex-col gap-gutter-xl">
          {filtered.length === 0 ? (
            <div className="bg-surface-card border border-hairline rounded p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
              <p className="font-headline text-headline-md text-on-surface">No matching sanctuary studios found.</p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="px-gutter-lg py-2.5 rounded-full bg-primary text-on-primary font-label text-label-lg"
              >
                Show All Locations
              </button>
            </div>
          ) : (
            filtered.map((loc) => (
              <article
                key={loc.id}
                className="bg-surface-card border border-hairline rounded overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
              >
                <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-hairline">
                  <img src={loc.image} alt={loc.name} className="w-full h-full aspect-[16/10] object-cover" />
                </div>
                <div className="lg:col-span-7 p-gutter-xl flex flex-col justify-between gap-gutter-lg">
                  <div className="flex flex-col gap-gutter-sm">
                    <span className="font-label text-label-sm uppercase text-terracotta">{loc.city}</span>
                    <h2 className="font-headline text-headline-md text-on-surface">{loc.name}</h2>
                    <p className="font-body text-body-md text-on-surface-muted">{loc.address}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm pt-gutter-xs font-body text-body-md text-on-surface">
                      <div>
                        <span className="font-label text-label-sm uppercase text-terracotta block">Hours</span>
                        <span>{loc.hours}</span>
                      </div>
                      <div>
                        <span className="font-label text-label-sm uppercase text-terracotta block">Phone &amp; Suites</span>
                        <span>
                          {loc.phone} • {loc.suites}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 pt-gutter-sm">
                      {loc.amenities.map((a) => (
                        <span
                          key={a}
                          className="px-3 py-1 rounded-full bg-surface-mist border border-hairline font-label text-label-sm text-on-surface-mist"
                        >
                          {a}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-gutter-md border-t border-hairline flex flex-wrap items-center gap-gutter-md">
                    <Link
                      to={`/book?location=${loc.id}`}
                      className="inline-flex items-center justify-center px-gutter-lg py-3 rounded-full bg-primary text-on-primary border border-primary hover:bg-primary-deep transition-colors"
                    >
                      <span className="font-label text-label-lg">Book at This Sanctuary</span>
                    </Link>
                    <Link
                      to="/treatments"
                      className="font-label text-label-lg text-primary hover:text-primary-deep transition-colors"
                    >
                      View 25-Treatment Menu →
                    </Link>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
      </section>

      {/* Section 3: Architectural Gallery */}
      <SanctuaryGallerySection bgClass="bg-surface" />

      {/* Section 4: Arrival & Tea Lounge Etiquette */}
      <section className="bg-surface-mist">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-x py-section-md lg:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6">
            <div className="bg-surface-card border border-hairline rounded p-gutter-sm">
              <img
                src={IMAGES.herbalTeaLounge}
                alt="Chamomile herbal tea lounge at Opal Massage Lounge"
                className="w-full aspect-[4/3] object-cover rounded-sm"
              />
            </div>
          </div>
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase text-terracotta">YOUR ARRIVAL EXPERIENCE</span>
            <h2 className="font-headline text-headline-lg text-on-surface">
              Unhurried From the Moment You Step Inside
            </h2>
            <p className="font-body text-body-lg text-on-surface-muted text-pretty">
              Arrive 15 minutes before your treatment to enjoy complimentary organic chamomile-tulsi tea, hang your coat in our cedar wardrobe, and consult one-on-one with your licensed therapist or esthetician.
            </p>
            <div className="pt-gutter-xs">
              <Link
                to="/own-a-spa"
                className="font-label text-label-lg text-primary hover:text-primary-deep transition-colors"
              >
                Interested in bringing Opal to your city? Explore Own a Spa →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
