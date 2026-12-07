import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import TreatmentsPage from './pages/TreatmentsPage';
import MassagesPage from './pages/MassagesPage';
import FacialsPage from './pages/FacialsPage';
import TreatmentDetailPage from './pages/TreatmentDetailPage';
import MembershipsPage from './pages/MembershipsPage';
import GiftCertificatesPage from './pages/GiftCertificatesPage';
import OwnASpaPage from './pages/OwnASpaPage';
import LocationsPage from './pages/LocationsPage';
import BookPage from './pages/BookPage';
import LegalPage from './pages/LegalPage';
import NotFoundPage from './pages/NotFoundPage';
import { MASSAGES, FACIALS } from './data/spaData';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          {/* Core Sanctuary Pages */}
          <Route index element={<HomePage />} />
          <Route path="treatments" element={<TreatmentsPage />} />
          <Route path="massages" element={<MassagesPage />} />
          <Route path="facials" element={<FacialsPage />} />
          <Route path="memberships" element={<MembershipsPage />} />
          <Route path="gift-certificates" element={<GiftCertificatesPage />} />
          <Route path="own-a-spa" element={<OwnASpaPage />} />
          <Route path="locations" element={<LocationsPage />} />
          <Route path="book" element={<BookPage />} />

          {/* 9 Explicit Massage Modality Routes */}
          {MASSAGES.map((m) => (
            <Route
              key={m.slug}
              path={`massages/${m.slug}`}
              element={<TreatmentDetailPage kind="massage" treatmentSlug={m.slug} />}
            />
          ))}
          <Route path="massages/:slug" element={<TreatmentDetailPage kind="massage" />} />

          {/* 16 Explicit Clinical & Botanical Facial Routes */}
          {FACIALS.map((f) => (
            <Route
              key={f.slug}
              path={`facials/${f.slug}`}
              element={<TreatmentDetailPage kind="facial" treatmentSlug={f.slug} />}
            />
          ))}
          <Route path="facials/:slug" element={<TreatmentDetailPage kind="facial" />} />

          {/* Legal & Accessibility Routes */}
          <Route path="legal/privacy" element={<LegalPage docKey="privacy" />} />
          <Route path="legal/terms" element={<LegalPage docKey="terms" />} />
          <Route path="legal/accessibility" element={<LegalPage docKey="accessibility" />} />
          <Route path="legal/:doc" element={<LegalPage />} />

          {/* 404 Fallback */}
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
