import { Link, useParams } from 'react-router-dom';
import { MASSAGES, FACIALS, ENHANCEMENTS } from '../data/spaData';
import SanctuaryGallerySection from '../components/SanctuaryGallerySection';

export default function TreatmentDetailPage({ kind, treatmentSlug }) {
  const params = useParams();
  const resolvedSlug = treatmentSlug || params.slug;
  const list = kind === 'massage' ? MASSAGES : FACIALS;
  const treatment = list.find((item) => item.slug === resolvedSlug);

  if (!treatment) {
    return (
      <section className="max-w-4xl mx-auto px-gutter-lg py-section-lg text-center flex flex-col items-center gap-gutter-md">
        <span className="font-label text-label-md uppercase text-terracotta">Treatment Not Found</span>
        <h1 className="font-headline text-headline-lg text-on-surface">
          We could not find that treatment ritual.
        </h1>
        <Link
          to={kind === 'massage' ? '/massages' : '/facials'}
          className="inline-flex items-center justify-center px-gutter-lg py-3 rounded-full bg-primary text-on-primary"
        >
          <span className="font-label text-label-lg">
            Browse All {kind === 'massage' ? 'Massages' : 'Facials'}
          </span>
        </Link>
      </section>
    );
  }

  const related = list.filter((item) => item.slug !== treatment.slug).slice(0, 3);

  return (
    <div className="bg-surface">
      {/* Breadcrumb */}
      <div className="bg-surface-mist border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-x py-3 flex items-center gap-2 font-label text-label-sm uppercase text-on-surface-muted">
          <Link to="/" className="hover:text-on-surface">
            Home
          </Link>
          <span>/</span>
          <Link to={kind === 'massage' ? '/massages' : '/facials'} className="hover:text-on-surface">
            {kind === 'massage' ? 'Massages' : 'Facials'}
          </Link>
          <span>/</span>
          <span className="text-terracotta">{treatment.name}</span>
        </div>
      </div>

      {/* Section 1: Editorial Split Hero */}
      <section className="border-b border-hairline bg-surface">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-x py-section-md lg:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-6">
            <div className="bg-surface-card border border-hairline rounded p-gutter-sm">
              <img
                src={treatment.image}
                alt={treatment.name}
                className="w-full aspect-[4/3] object-cover rounded-sm"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md uppercase text-terracotta">
                {kind === 'massage' ? 'THERAPEUTIC MASSAGE MODALITY' : 'CLINICAL & BOTANICAL FACIAL'} •{' '}
                {treatment.duration}
              </span>
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
                {treatment.name}
              </h1>
              <p className="font-body text-body-lg text-on-surface-muted text-pretty">{treatment.description}</p>
            </div>

            {/* Pricing Strip */}
            <div className="grid grid-cols-3 border border-hairline rounded bg-surface-card divide-x divide-hairline">
              <div className="p-gutter-md flex flex-col gap-1">
                <span className="font-label text-label-sm uppercase text-terracotta">First Visit</span>
                <span className="font-headline text-headline-md text-on-surface tabular-nums">
                  {treatment.introPrice}
                </span>
              </div>
              <div className="p-gutter-md flex flex-col gap-1">
                <span className="font-label text-label-sm uppercase text-primary">Member Rate</span>
                <span className="font-headline text-headline-md text-on-surface tabular-nums">
                  {treatment.memberPrice}
                </span>
              </div>
              <div className="p-gutter-md flex flex-col gap-1">
                <span className="font-label text-label-sm uppercase text-on-surface-muted">Standard</span>
                <span className="font-headline text-headline-md text-on-surface-muted tabular-nums">
                  {treatment.standardPrice}
                </span>
              </div>
            </div>

            {/* Benefits */}
            <div className="bg-surface-card border border-hairline rounded p-gutter-lg flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm uppercase text-terracotta">Key Sanctuary Outcomes</span>
              <ul className="flex flex-col gap-gutter-xs">
                {treatment.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-gutter-sm font-body text-body-md text-on-surface">
                    <span className="material-symbols-outlined text-primary text-base mt-0.5" aria-hidden="true">
                      check_circle
                    </span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-md">
              <Link
                to={`/book?type=${kind}&treatment=${treatment.slug}`}
                className="inline-flex items-center justify-center px-gutter-lg py-3 rounded-full bg-primary text-on-primary border border-primary hover:bg-primary-deep transition-colors"
              >
                <span className="font-label text-label-lg">Request This Appointment</span>
              </Link>
              <Link
                to="/memberships"
                className="inline-flex items-center justify-center px-gutter-lg py-3 rounded-full bg-surface-card text-on-surface border border-hairline hover:bg-surface-mist transition-colors"
              >
                <span className="font-label text-label-lg">Save with Membership</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Inside the Suite & Botanical Profile */}
      <section className="bg-surface-mist border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-x py-section-md lg:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase text-terracotta">
              TAILORED SENSORY &amp; CLINICAL PROFILE
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              Crafted Around Your Comfort &amp; Goals
            </h2>
            <p className="font-body text-body-lg text-on-surface-muted text-pretty">
              <strong>Ideal For:</strong> {treatment.idealFor}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-xs">
              <div className="bg-surface-card border border-hairline rounded p-gutter-lg flex flex-col gap-1">
                <span className="font-label text-label-sm uppercase text-terracotta">
                  {kind === 'massage' ? 'Pressure Calibration' : 'Treatment Intensity'}
                </span>
                <span className="font-headline text-headline-sm text-on-surface">
                  {treatment.pressureLabel || treatment.intensityLabel}
                </span>
              </div>
              <div className="bg-surface-card border border-hairline rounded p-gutter-lg flex flex-col gap-1">
                <span className="font-label text-label-sm uppercase text-primary">
                  {kind === 'massage' ? 'Botanical Oils' : 'Active Formulations'}
                </span>
                <span className="font-body text-body-md text-on-surface">
                  {treatment.botanicalBlend || treatment.botanicalActives}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-surface-card border border-hairline rounded p-gutter-sm">
              <img
                src={treatment.secondaryImage}
                alt={`${treatment.name} sanctuary suite`}
                className="w-full aspect-[16/10] object-cover rounded-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: 4-Step Sanctuary Protocol */}
      <section className="bg-surface border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-x py-section-md lg:py-section-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs border-b border-hairline pb-gutter-lg">
            <span className="font-label text-label-md uppercase text-terracotta">STEP-BY-STEP RITUAL</span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              Your {treatment.name} Journey
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            {treatment.protocolSteps.map((st) => (
              <div
                key={st.step}
                className="bg-surface-card border border-hairline rounded p-gutter-lg flex flex-col gap-gutter-sm"
              >
                <span className="font-display text-headline-lg text-terracotta tabular-nums">{st.step}</span>
                <h3 className="font-headline text-headline-sm text-on-surface">{st.title}</h3>
                <p className="font-body text-body-md text-on-surface-muted text-pretty">{st.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Unhurried Lounge & Tea Integration */}
      <section className="bg-surface-mist border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-x py-section-md lg:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-5">
            <div className="bg-surface-card border border-hairline rounded p-gutter-sm">
              <img
                src={treatment.tertiaryImage}
                alt="Unhurried post-treatment herbal tea lounge and botanical apothecary"
                className="w-full aspect-[4/3] object-cover rounded-sm"
              />
            </div>
          </div>
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase text-primary">GUEST REFLECTION</span>
            <blockquote className="font-display text-headline-md lg:text-headline-lg text-on-surface italic text-balance">
              &ldquo;{treatment.guestQuote.quote}&rdquo;
            </blockquote>
            <span className="font-label text-label-md uppercase text-terracotta">
              — {treatment.guestQuote.author}
            </span>
            <p className="font-body text-body-md text-on-surface-muted pt-gutter-xs border-t border-hairline">
              Every appointment includes 15 minutes of unhurried lounge decompression with warm chamomile-tulsi tea and mineral water.
            </p>
          </div>
        </div>
      </section>

      {/* Section 5: Recommended Enhancements */}
      <section className="bg-surface border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-x py-section-md lg:py-section-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md border-b border-hairline pb-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md uppercase text-terracotta">CURATED UPGRADES</span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                Elevate Your Session
              </h2>
            </div>
            <Link to="/memberships" className="font-label text-label-lg text-primary hover:text-primary-deep">
              Members Save 20–25% on Add-Ons →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {ENHANCEMENTS.map((enh) => (
              <article
                key={enh.name}
                className="bg-surface-card border border-hairline rounded overflow-hidden flex flex-col justify-between"
              >
                <img
                  src={enh.image}
                  alt={enh.name}
                  className="w-full aspect-[16/10] object-cover border-b border-hairline"
                />
                <div className="p-gutter-lg flex flex-col gap-gutter-xs flex-1 justify-between">
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm uppercase text-terracotta tabular-nums">
                      {enh.duration} • Member {enh.memberPrice} / Std {enh.standardPrice}
                    </span>
                    <h3 className="font-headline text-headline-sm text-on-surface">{enh.name}</h3>
                    <p className="font-body text-body-md text-on-surface-muted">{enh.description}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Treatment FAQs */}
      <section className="bg-surface-mist border-b border-hairline">
        <div className="max-w-5xl mx-auto px-gutter-lg lg:px-page-x py-section-md lg:py-section-lg flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs border-b border-hairline pb-gutter-md">
            <span className="font-label text-label-md uppercase text-terracotta">FREQUENTLY ASKED QUESTIONS</span>
            <h2 className="font-headline text-headline-lg text-on-surface">
              Preparing for Your {treatment.name}
            </h2>
          </div>

          <div className="flex flex-col gap-gutter-md">
            {treatment.faqs.map((faq) => (
              <div key={faq.q} className="bg-surface-card border border-hairline rounded p-gutter-lg flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-headline-sm text-on-surface">{faq.q}</h3>
                <p className="font-body text-body-md text-on-surface-muted">{faq.a}</p>
              </div>
            ))}
            <div className="bg-surface-card border border-hairline rounded p-gutter-lg flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-headline-sm text-on-surface">
                When should I arrive before my appointment?
              </h3>
              <p className="font-body text-body-md text-on-surface-muted">
                Please arrive 15 minutes prior to your scheduled start time so you can enjoy warm herbal tea and complete your brief digital intake without rushing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Sanctuary Gallery & Related Treatments */}
      <SanctuaryGallerySection bgClass="bg-surface" />

      <section className="bg-surface-mist">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-x py-section-md lg:py-section-lg flex flex-col gap-gutter-lg">
          <div className="flex items-center justify-between border-b border-hairline pb-gutter-md">
            <h2 className="font-headline text-headline-md text-on-surface">
              More {kind === 'massage' ? 'Therapeutic Massages' : 'Clinical & Botanical Facials'}
            </h2>
            <Link
              to={kind === 'massage' ? '/massages' : '/facials'}
              className="font-label text-label-lg text-primary hover:text-primary-deep"
            >
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={`/${kind === 'massage' ? 'massages' : 'facials'}/${item.slug}`}
                className="bg-surface-card border border-hairline rounded overflow-hidden flex flex-col hover:border-outline transition-colors"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full aspect-[16/10] object-cover border-b border-hairline"
                />
                <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm uppercase text-terracotta tabular-nums">
                    {item.duration} • Intro {item.introPrice}
                  </span>
                  <h3 className="font-headline text-headline-sm text-on-surface">{item.name}</h3>
                  <p className="font-body text-body-md text-on-surface-muted">{item.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
