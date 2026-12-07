import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { MASSAGES, FACIALS, LOCATIONS, MEMBERSHIP_TIERS, IMAGES } from '../data/spaData';
import SanctuaryGallerySection from '../components/SanctuaryGallerySection';

export default function BookPage() {
  const [searchParams] = useSearchParams();
  const initialType = searchParams.get('type') === 'facial' ? 'facial' : 'massage';
  const initialTreatment = searchParams.get('treatment') || (initialType === 'facial' ? FACIALS[0].slug : MASSAGES[0].slug);
  const initialLocation = searchParams.get('location') || LOCATIONS[0].id;
  const offer = searchParams.get('offer');
  const membership = searchParams.get('membership');

  const [category, setCategory] = useState(initialType);
  const [treatmentSlug, setTreatmentSlug] = useState(initialTreatment);
  const [locationId, setLocationId] = useState(initialLocation);
  const [date, setDate] = useState('2026-12-14');
  const [timeWindow, setTimeWindow] = useState('Afternoon (12:00 PM – 4:00 PM)');
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const currentList = category === 'massage' ? MASSAGES : FACIALS;
  const selectedTreatment = currentList.find((t) => t.slug === treatmentSlug) || currentList[0];
  const selectedLocation = LOCATIONS.find((l) => l.id === locationId) || LOCATIONS[0];
  const selectedMembership = MEMBERSHIP_TIERS.find((m) => m.id === membership);

  const handleCategoryChange = (nextCategory) => {
    setCategory(nextCategory);
    setTreatmentSlug(nextCategory === 'massage' ? MASSAGES[0].slug : FACIALS[0].slug);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setConfirmed(true);
  };

  return (
    <div className="bg-surface">
      {/* Section 1: Hero */}
      <section className="bg-surface-mist border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-x py-section-md grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md uppercase text-terracotta">
              {offer === 'intro-79'
                ? 'FIRST-TIME GUEST PRIVILEGE • $79 INTRODUCTORY RATE APPLIED'
                : selectedMembership
                ? `MEMBERSHIP ENROLLMENT • ${selectedMembership.name.toUpperCase()}`
                : 'SANCTUARY RESERVATION'}
            </span>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface">
              Request an Appointment
            </h1>
            <p className="font-body text-body-lg text-on-surface-muted max-w-2xl">
              Select your sanctuary studio, preferred modality or clinical facial, and consultation notes below.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="bg-surface-card border border-hairline rounded p-gutter-sm">
              <img
                src={IMAGES.bookHero}
                alt="Botanical aromatherapy spa sanctuary ready for your appointment"
                className="w-full aspect-[16/10] object-cover rounded-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Booking Form + Session Summary */}
      <section className="border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-x py-section-md lg:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-8 bg-surface-card border border-hairline rounded p-gutter-xl">
            {confirmed ? (
              <div className="flex flex-col gap-gutter-md">
                <span className="font-label text-label-md uppercase text-primary">APPOINTMENT REQUEST RECEIVED</span>
                <h2 className="font-headline text-headline-lg text-on-surface">
                  We look forward to welcoming you, {guestName}.
                </h2>
                <p className="font-body text-body-lg text-on-surface-muted">
                  Your request for <strong>{selectedTreatment.name}</strong> at{' '}
                  <strong>{selectedLocation.name}</strong> on <strong>{date}</strong> ({timeWindow}) has been sent to our concierge desk. Confirmation details will arrive at <strong>{guestEmail}</strong>.
                </p>
                <div className="flex flex-wrap gap-gutter-md pt-gutter-sm">
                  <button
                    type="button"
                    onClick={() => setConfirmed(false)}
                    className="inline-flex items-center justify-center px-gutter-lg py-3 rounded-full bg-primary text-on-primary border border-primary hover:bg-primary-deep transition-colors"
                  >
                    <span className="font-label text-label-lg">Book Another Session</span>
                  </button>
                  <Link
                    to="/"
                    className="inline-flex items-center justify-center px-gutter-lg py-3 rounded-full bg-surface-card text-on-surface border border-hairline hover:bg-surface-mist transition-colors"
                  >
                    <span className="font-label text-label-lg">Return Home</span>
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-lg">
                <div>
                  <span className="font-label text-label-sm uppercase text-terracotta block mb-2">
                    01 • Select Discipline
                  </span>
                  <div className="grid grid-cols-2 gap-gutter-md">
                    <button
                      type="button"
                      onClick={() => handleCategoryChange('massage')}
                      className={`p-gutter-md rounded border text-left transition-colors ${
                        category === 'massage'
                          ? 'border-primary bg-primary-soft'
                          : 'border-hairline bg-surface hover:border-outline'
                      }`}
                    >
                      <div className="font-label text-label-lg text-on-surface">Therapeutic Massage</div>
                      <div className="font-body text-body-md text-on-surface-muted">9 Modalities</div>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCategoryChange('facial')}
                      className={`p-gutter-md rounded border text-left transition-colors ${
                        category === 'facial'
                          ? 'border-primary bg-primary-soft'
                          : 'border-hairline bg-surface hover:border-outline'
                      }`}
                    >
                      <div className="font-label text-label-lg text-on-surface">Clinical &amp; Botanical Facial</div>
                      <div className="font-body text-body-md text-on-surface-muted">16 Treatments</div>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-md text-on-surface">Sanctuary Location</span>
                    <select
                      value={locationId}
                      onChange={(e) => setLocationId(e.target.value)}
                      className="rounded border-hairline bg-surface text-on-surface focus:border-primary focus:ring-primary"
                    >
                      {LOCATIONS.map((loc) => (
                        <option key={loc.id} value={loc.id}>
                          {loc.name}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-md text-on-surface">
                      {category === 'massage' ? 'Massage Modality' : 'Facial Treatment'}
                    </span>
                    <select
                      value={selectedTreatment.slug}
                      onChange={(e) => setTreatmentSlug(e.target.value)}
                      className="rounded border-hairline bg-surface text-on-surface focus:border-primary focus:ring-primary"
                    >
                      {currentList.map((item) => (
                        <option key={item.slug} value={item.slug}>
                          {item.name} ({item.duration})
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-md text-on-surface">Preferred Date</span>
                    <input
                      type="date"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="rounded border-hairline bg-surface text-on-surface focus:border-primary focus:ring-primary"
                    />
                  </label>

                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-md text-on-surface">Time Window</span>
                    <select
                      value={timeWindow}
                      onChange={(e) => setTimeWindow(e.target.value)}
                      className="rounded border-hairline bg-surface text-on-surface focus:border-primary focus:ring-primary"
                    >
                      <option>Morning (9:00 AM – 12:00 PM)</option>
                      <option>Afternoon (12:00 PM – 4:00 PM)</option>
                      <option>Evening (4:00 PM – 8:30 PM)</option>
                    </select>
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-md text-on-surface">Full Name</span>
                    <input
                      type="text"
                      required
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="Maya Lin"
                      className="rounded border-hairline bg-surface text-on-surface focus:border-primary focus:ring-primary"
                    />
                  </label>

                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-md text-on-surface">Email Address</span>
                    <input
                      type="email"
                      required
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      placeholder="maya@example.com"
                      className="rounded border-hairline bg-surface text-on-surface focus:border-primary focus:ring-primary"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-on-surface">
                    Pressure, Focus Areas, or Skin Sensitivity Notes (Optional)
                  </span>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Medium-firm shoulder focus, unscented botanical oil preferred..."
                    className="rounded border-hairline bg-surface text-on-surface focus:border-primary focus:ring-primary"
                  />
                </label>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center px-gutter-lg py-3 rounded-full bg-primary text-on-primary border border-primary hover:bg-primary-deep transition-colors self-start"
                >
                  <span className="font-label text-label-lg">Confirm Appointment Request</span>
                </button>
              </form>
            )}
          </div>

          <aside className="lg:col-span-4 bg-surface-card border border-hairline rounded p-gutter-xl flex flex-col gap-gutter-md">
            <span className="font-label text-label-sm uppercase text-terracotta">SESSION SUMMARY</span>
            <img
              src={selectedTreatment.image}
              alt={selectedTreatment.name}
              className="w-full aspect-[16/10] object-cover rounded-sm border border-hairline"
            />
            <div className="flex flex-col gap-1 border-b border-hairline pb-gutter-md">
              <h2 className="font-headline text-headline-sm text-on-surface">{selectedTreatment.name}</h2>
              <p className="font-body text-body-md text-on-surface-muted">{selectedTreatment.summary}</p>
            </div>
            <div className="flex flex-col gap-gutter-xs font-body text-body-md">
              <div className="flex justify-between">
                <span className="text-on-surface-muted">Duration</span>
                <span className="font-label text-on-surface tabular-nums">{selectedTreatment.duration}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-muted">First-Time / Member Rate</span>
                <span className="font-label text-primary tabular-nums">{selectedTreatment.introPrice}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-muted">Studio</span>
                <span className="font-label text-on-surface text-right">{selectedLocation.city}</span>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Section 3: What to Expect */}
      <section className="bg-surface-mist border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-x py-section-md lg:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-5">
            <div className="bg-surface-card border border-hairline rounded p-gutter-sm">
              <img
                src={IMAGES.herbalTeaLounge}
                alt="Herbal tea service before your treatment"
                className="w-full aspect-[4/3] object-cover rounded-sm"
              />
            </div>
          </div>
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase text-terracotta">BOOKING &amp; ARRIVAL POLICIES</span>
            <h2 className="font-headline text-headline-lg text-on-surface">
              Relaxed Cancellation &amp; Consultation Standards
            </h2>
            <p className="font-body text-body-lg text-on-surface-muted">
              Every session includes a 5-minute consultation and 5-minute unhurried dressing transition so your full treatment time is honored on the table. Need to reschedule? Simply notify our concierge at least 24 hours before your session.
            </p>
          </div>
        </div>
      </section>

      <SanctuaryGallerySection bgClass="bg-surface" />
    </div>
  );
}
