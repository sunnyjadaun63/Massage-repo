import { Link } from 'react-router-dom';
import { SANCTUARY_GALLERY } from '../data/spaData';

export default function SanctuaryGallerySection({
  eyebrow = 'ARCHITECTURAL SANCTUARY STANDARDS',
  title = 'Inside Every Opal Massage Lounge',
  bgClass = 'bg-surface-mist',
}) {
  return (
    <section className={`${bgClass} border-b border-hairline`}>
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-x py-section-md lg:py-section-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md border-b border-hairline pb-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md uppercase text-terracotta">{eyebrow}</span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              {title}
            </h2>
          </div>
          <Link
            to="/locations"
            className="font-label text-label-lg text-primary hover:text-primary-deep transition-colors"
          >
            Explore Studio Locations →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {SANCTUARY_GALLERY.map((item) => (
            <article
              key={item.title}
              className="bg-surface-card border border-hairline rounded overflow-hidden flex flex-col justify-between h-full"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full aspect-[4/3] object-cover border-b border-hairline"
              />
              <div className="p-gutter-lg flex flex-col gap-gutter-xs flex-1">
                <h3 className="font-headline text-title-md text-on-surface">{item.title}</h3>
                <p className="font-body text-body-md text-on-surface-muted text-pretty">{item.caption}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
