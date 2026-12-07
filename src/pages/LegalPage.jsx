import { Link, useParams } from 'react-router-dom';
import { IMAGES } from '../data/spaData';
import SanctuaryGallerySection from '../components/SanctuaryGallerySection';

const DOCS = {
  privacy: {
    eyebrow: 'SANCTUARY PRIVACY',
    title: 'Privacy Policy',
    updated: 'Effective January 1, 2026',
    image: IMAGES.legalPrivacy,
    sections: [
      {
        heading: 'Health Intake & Consultation Confidentiality',
        body: 'Opal Massage Lounge respects your personal privacy and health intake confidentiality. Consultation records—including pressure preferences, contraindications, prenatal status, and skin-barrier notes—are used solely by your licensed therapist or esthetician to tailor your care.',
      },
      {
        heading: 'Communication & Membership Summaries',
        body: 'We never sell or rent guest contact information to third parties. Appointment reminders and membership credit summaries are sent only according to your communication preferences.',
      },
      {
        heading: 'Your Data Rights',
        body: 'Guests may update intake notes, adjust marketing opt-ins, or request deletion of non-clinical contact records anytime through their local sanctuary concierge.',
      },
    ],
  },
  terms: {
    eyebrow: 'GUEST POLICIES',
    title: 'Terms & Conditions',
    updated: 'Effective January 1, 2026',
    image: IMAGES.legalTerms,
    sections: [
      {
        heading: '24-Hour Rescheduling Courtesy',
        body: 'We kindly request 24 hours notice to reschedule or cancel an appointment so another guest may enjoy the suite.',
      },
      {
        heading: 'Membership Credit Rollover',
        body: 'Membership credits roll over automatically every month and remain valid while your membership is active. Credits may also be shared with designated family or guests.',
      },
      {
        heading: 'First-Time Guest Privilege',
        body: 'Introductory $79 privileges apply to first-time local guests on a single 60-minute Swedish, Deep Tissue, or Opal Signature Facial.',
      },
    ],
  },
  accessibility: {
    eyebrow: 'INCLUSIVE CARE',
    title: 'Accessibility Statement',
    updated: 'WCAG 2.1 AA Commitment',
    image: IMAGES.legalAccessibility,
    sections: [
      {
        heading: 'Physical Sanctuary Access',
        body: 'Every Opal Massage Lounge studio provides step-free suite access, wide doorways, hydraulic height-adjustable massage tables, and ground-floor accessible restrooms.',
      },
      {
        heading: 'Sensory & Botanical Accommodations',
        body: 'We gladly provide fragrance-free oil and skincare protocols, adjusted music volume or silent suites, and gentle temperature calibration on request.',
      },
      {
        heading: 'Digital Accessibility',
        body: 'If you encounter any difficulty navigating our online menu or booking an accommodation, please contact your local sanctuary concierge directly.',
      },
    ],
  },
};

export default function LegalPage({ docKey }) {
  const params = useParams();
  const content = DOCS[docKey || params.doc] || DOCS.privacy;

  return (
    <div className="bg-surface">
      <section className="border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-x py-section-md grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md uppercase text-terracotta">{content.eyebrow}</span>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface">
              {content.title}
            </h1>
            <span className="font-label text-label-sm uppercase text-on-surface-muted pt-2">
              {content.updated}
            </span>
          </div>
          <div className="lg:col-span-6">
            <div className="bg-surface-card border border-hairline rounded p-gutter-sm">
              <img
                src={content.image}
                alt={content.title}
                className="w-full aspect-[16/10] object-cover rounded-sm"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface-mist border-b border-hairline">
        <div className="max-w-4xl mx-auto px-gutter-lg lg:px-page-x py-section-md lg:py-section-lg flex flex-col gap-gutter-lg">
          {content.sections.map((sec) => (
            <article key={sec.heading} className="bg-surface-card border border-hairline rounded p-gutter-xl flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-sm text-on-surface">{sec.heading}</h2>
              <p className="font-body text-body-lg text-on-surface-muted leading-relaxed">{sec.body}</p>
            </article>
          ))}

          <div className="pt-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
            <Link to="/" className="font-label text-label-lg text-primary hover:text-primary-deep">
              ← Return to Opal Massage Lounge Home
            </Link>
            <Link
              to="/book"
              className="inline-flex items-center justify-center px-gutter-lg py-3 rounded-full bg-primary text-on-primary"
            >
              <span className="font-label text-label-lg">Book an Appointment</span>
            </Link>
          </div>
        </div>
      </section>

      <SanctuaryGallerySection bgClass="bg-surface" />
    </div>
  );
}
