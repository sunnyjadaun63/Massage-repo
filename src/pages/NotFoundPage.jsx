import { Link } from 'react-router-dom';
import { IMAGES } from '../data/spaData';
import SanctuaryGallerySection from '../components/SanctuaryGallerySection';

export default function NotFoundPage() {
  return (
    <div className="bg-surface">
      <section className="border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-x py-section-md lg:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase text-terracotta">404 • SANCTUARY PAGE NOT FOUND</span>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface">
              Take a breath—let us guide you back.
            </h1>
            <p className="font-body text-body-lg text-on-surface-muted">
              The page you requested could not be located. Explore our 25 treatments or return to the sanctuary home page.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <Link
                to="/"
                className="inline-flex items-center justify-center px-gutter-lg py-3 rounded-full bg-primary text-on-primary border border-primary hover:bg-primary-deep transition-colors"
              >
                <span className="font-label text-label-lg">Return Home</span>
              </Link>
              <Link
                to="/treatments"
                className="inline-flex items-center justify-center px-gutter-lg py-3 rounded-full bg-surface-card text-on-surface border border-hairline hover:bg-surface-mist transition-colors"
              >
                <span className="font-label text-label-lg">Explore 25 Treatments</span>
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="bg-surface-card border border-hairline rounded p-gutter-sm">
              <img
                src={IMAGES.notFound}
                alt="Fresh rosemary and folded white spa linens"
                className="w-full aspect-[16/10] object-cover rounded-sm"
              />
            </div>
          </div>
        </div>
      </section>

      <SanctuaryGallerySection bgClass="bg-surface-mist" />
    </div>
  );
}
