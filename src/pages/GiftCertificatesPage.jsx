import { useState } from 'react';
import { Link } from 'react-router-dom';
import { IMAGES } from '../data/spaData';
import SanctuaryGallerySection from '../components/SanctuaryGallerySection';

const AMOUNTS = ['$79 (Intro 60-Min)', '$125 (Signature Ritual)', '$175 (90-Min Sanctuary)', '$250 (Couples Retreat)'];

const OCCASIONS = [
  {
    title: 'Anniversaries & Couples Retreats',
    detail: 'Dual oak-and-linen sanctuary suites with side-by-side customized pressure and herbal tea.',
    image: IMAGES.couples,
  },
  {
    title: 'Prenatal Pampering & Baby Showers',
    detail: 'Supportive side-lying bolster comfort and unscented calendula bodywork for expectant mothers.',
    image: IMAGES.prenatal,
  },
  {
    title: 'Birthdays & Milestone Celebrations',
    detail: 'Embossed sage gift boxes tied with raw silk ribbon and redeemable on any of our 25 rituals.',
    image: IMAGES.giftCertificates,
  },
  {
    title: 'Executive & Client Appreciation',
    detail: 'Curated group gifting packages for teams, hospitality partners, and VIP milestones.',
    image: IMAGES.herbalTeaLounge,
  },
];

export default function GiftCertificatesPage() {
  const [format, setFormat] = useState('digital');
  const [selectedAmount, setSelectedAmount] = useState(AMOUNTS[1]);
  const [recipientName, setRecipientName] = useState('');
  const [recipientEmail, setRecipientEmail] = useState('');
  const [message, setMessage] = useState('Take an unhurried afternoon to rest and restore.');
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
            <span className="font-label text-label-md uppercase text-terracotta">GIFT CERTIFICATES</span>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              Give the Gift of Calm
            </h1>
            <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
              Share instant digital gift certificates or embossed sage-and-linen studio gift boxes for birthdays, anniversaries, prenatal pampering, and milestones.
            </p>
            <div className="flex flex-wrap gap-gutter-md pt-gutter-xs">
              <a
                href="#configure"
                className="inline-flex items-center justify-center px-gutter-lg py-3 rounded-full bg-primary text-on-primary border border-primary hover:bg-primary-deep transition-colors"
              >
                <span className="font-label text-label-lg">Design a Gift Certificate</span>
              </a>
              <Link
                to="/treatments"
                className="inline-flex items-center justify-center px-gutter-lg py-3 rounded-full bg-surface-card text-on-surface border border-hairline hover:bg-surface-mist transition-colors"
              >
                <span className="font-label text-label-lg">Browse 25 Treatments</span>
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="bg-surface-card border border-hairline rounded p-gutter-sm">
              <img
                src={IMAGES.giftCertificates}
                alt="Embossed sage-green and cream Opal Massage Lounge gift certificate tied with raw silk ribbon"
                className="w-full aspect-[16/10] object-cover rounded-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Configurator */}
      <section id="configure" className="bg-surface-mist border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-x py-section-md lg:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-7 bg-surface-card border border-hairline rounded p-gutter-xl">
            {submitted ? (
              <div className="flex flex-col gap-gutter-md">
                <span className="font-label text-label-md uppercase text-primary">GIFT ORDER RESERVED</span>
                <h2 className="font-headline text-headline-lg text-on-surface">
                  Your Gift Certificate is Ready for Checkout
                </h2>
                <p className="font-body text-body-lg text-on-surface-muted">
                  Format: <strong>{format === 'digital' ? 'Instant Digital Certificate' : 'Embossed Studio Gift Box'}</strong> • Value: <strong>{selectedAmount}</strong>
                  {recipientName ? ` • For ${recipientName}` : ''}
                </p>
                <div className="flex flex-wrap gap-gutter-md pt-gutter-sm">
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="inline-flex items-center justify-center px-gutter-lg py-3 rounded-full bg-primary text-on-primary border border-primary hover:bg-primary-deep transition-colors"
                  >
                    <span className="font-label text-label-lg">Create Another Gift</span>
                  </button>
                  <Link
                    to="/locations"
                    className="inline-flex items-center justify-center px-gutter-lg py-3 rounded-full bg-surface-card text-on-surface border border-hairline hover:bg-surface-mist transition-colors"
                  >
                    <span className="font-label text-label-lg">Pick Up In-Spa</span>
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-lg">
                <div>
                  <span className="font-label text-label-sm uppercase text-terracotta">Step 01 • Presentation</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-sm">
                    <button
                      type="button"
                      onClick={() => setFormat('digital')}
                      className={`p-gutter-md rounded border text-left transition-colors ${
                        format === 'digital'
                          ? 'border-primary bg-primary-soft'
                          : 'border-hairline bg-surface-card hover:border-outline'
                      }`}
                    >
                      <div className="font-label text-label-lg text-on-surface">Instant Digital Certificate</div>
                      <div className="font-body text-body-md text-on-surface-muted">Delivered immediately via email</div>
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormat('box')}
                      className={`p-gutter-md rounded border text-left transition-colors ${
                        format === 'box'
                          ? 'border-primary bg-primary-soft'
                          : 'border-hairline bg-surface-card hover:border-outline'
                      }`}
                    >
                      <div className="font-label text-label-lg text-on-surface">Embossed Studio Gift Box</div>
                      <div className="font-body text-body-md text-on-surface-muted">Raw silk ribbon &amp; eucalyptus sachet</div>
                    </button>
                  </div>
                </div>

                <div>
                  <span className="font-label text-label-sm uppercase text-terracotta">Step 02 • Select Value or Package</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm pt-gutter-sm">
                    {AMOUNTS.map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => setSelectedAmount(amt)}
                        className={`px-gutter-md py-3 rounded border text-left font-label text-label-md transition-colors ${
                          selectedAmount === amt
                            ? 'border-primary bg-primary text-on-primary'
                            : 'border-hairline bg-surface text-on-surface hover:border-outline'
                        }`}
                      >
                        {amt}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-md text-on-surface">Recipient Name</span>
                    <input
                      type="text"
                      required
                      value={recipientName}
                      onChange={(e) => setRecipientName(e.target.value)}
                      placeholder="Claire Bennett"
                      className="rounded border-hairline bg-surface text-on-surface focus:border-primary focus:ring-primary"
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-md text-on-surface">Recipient Email</span>
                    <input
                      type="email"
                      required={format === 'digital'}
                      value={recipientEmail}
                      onChange={(e) => setRecipientEmail(e.target.value)}
                      placeholder="claire@example.com"
                      className="rounded border-hairline bg-surface text-on-surface focus:border-primary focus:ring-primary"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-on-surface">Personal Note</span>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="rounded border-hairline bg-surface text-on-surface focus:border-primary focus:ring-primary"
                  />
                </label>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center px-gutter-lg py-3 rounded-full bg-primary text-on-primary border border-primary hover:bg-primary-deep transition-colors self-start"
                >
                  <span className="font-label text-label-lg">Reserve Gift Certificate</span>
                </button>
              </form>
            )}
          </div>

          {/* Live Certificate Preview */}
          <div className="lg:col-span-5 bg-surface-card border border-primary rounded p-gutter-xl flex flex-col gap-gutter-md">
            <span className="font-label text-label-sm uppercase text-terracotta">LIVE CERTIFICATE PREVIEW</span>
            <div className="border border-hairline rounded bg-surface p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between border-b border-hairline pb-gutter-sm">
                <span className="font-headline text-headline-sm uppercase tracking-wider text-on-surface">
                  OPAL MASSAGE LOUNGE
                </span>
                <span className="font-label text-label-sm uppercase text-primary">
                  {format === 'digital' ? 'Digital' : 'Studio Box'}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm uppercase text-on-surface-muted">Presented To</span>
                <span className="font-headline text-headline-md text-on-surface">
                  {recipientName || 'Your Honored Guest'}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm uppercase text-on-surface-muted">Sanctuary Privilege</span>
                <span className="font-label text-label-lg text-primary">{selectedAmount}</span>
              </div>
              <p className="font-body text-body-md italic text-on-surface-muted border-t border-hairline pt-gutter-sm">
                &ldquo;{message}&rdquo;
              </p>
              <span className="font-label text-label-sm uppercase text-on-surface-muted">
                Redeemable across all 25 Massage &amp; Facial treatments • Never Expires
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Occasions Photo Gallery */}
      <section className="bg-surface border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-x py-section-md lg:py-section-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs border-b border-hairline pb-gutter-lg">
            <span className="font-label text-label-md uppercase text-terracotta">THOUGHTFUL GIFTING</span>
            <h2 className="font-headline text-headline-lg text-on-surface">Occasions Worth Pausing For</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            {OCCASIONS.map((occ) => (
              <article key={occ.title} className="bg-surface-card border border-hairline rounded overflow-hidden flex flex-col">
                <img src={occ.image} alt={occ.title} className="w-full aspect-[4/3] object-cover border-b border-hairline" />
                <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                  <h3 className="font-headline text-title-md text-on-surface">{occ.title}</h3>
                  <p className="font-body text-body-md text-on-surface-muted">{occ.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Sanctuary Preview */}
      <SanctuaryGallerySection bgClass="bg-surface-mist" />
    </div>
  );
}
