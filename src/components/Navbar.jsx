import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { MASSAGES, FACIALS } from '../data/spaData';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDesktopMenu, setOpenDesktopMenu] = useState(null);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setOpenDesktopMenu(null);
  }, [pathname]);

  const navLinkClass = ({ isActive }) =>
    `py-2 border-b-2 font-label text-label-lg whitespace-nowrap transition-colors duration-state-change ease-state-change ${
      isActive
        ? 'border-terracotta-warm text-on-surface'
        : 'border-transparent text-on-surface-muted hover:text-on-surface'
    }`;

  const isMassagesActive = pathname.startsWith('/massages');
  const isFacialsActive = pathname.startsWith('/facials');

  return (
    <>
      {/* 1. TOP ANNOUNCEMENT BAR */}
      <div className="bg-surface-mist border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-x py-2.5 text-center">
          <p className="font-label text-label-md uppercase text-on-surface-mist">
            FIRST-TIME GUEST PRIVILEGE: $79 INTRODUCTORY 60-MIN MASSAGE OR SIGNATURE FACIAL •{' '}
            <Link
              to="/book?offer=intro-79"
              className="underline decoration-terracotta text-on-surface hover:text-primary transition-colors duration-state-change ease-state-change"
            >
              BOOK ONLINE
            </Link>
          </p>
        </div>
      </div>

      {/* 1B. COMPLETE 7-ITEM STICKY NAVBAR */}
      <header className="sticky top-0 z-40 bg-surface border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-x h-20 flex items-center justify-between gap-gutter-md">
          {/* Left: Wordmark + Minimalist Botanical Leaf Icon */}
          <Link to="/" className="inline-flex items-center gap-gutter-sm text-on-surface shrink-0">
            <svg
              className="w-5 h-5 text-primary shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <path
                d="M12 21c-4.5-3.2-7-7.4-7-12 0-2.5 1-4.8 2.8-6.4C9.6 4.2 12 7.2 12 11c0-3.8 2.4-6.8 4.2-8.4C18 4.2 19 6.5 19 9c0 4.6-2.5 8.8-7 12Z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path d="M12 11v10" strokeLinecap="round" />
            </svg>
            <span className="font-headline text-headline-sm uppercase tracking-wider text-on-surface whitespace-nowrap">
              OPAL MASSAGE LOUNGE
            </span>
          </Link>

          {/* Center: 7 Exact Navigation Items with Mega-Dropdowns */}
          <nav aria-label="Primary" className="hidden xl:flex items-center gap-gutter-md">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>

            {/* Massages Mega-Dropdown (9 Modalities) */}
            <div
              className="relative group"
              onMouseEnter={() => setOpenDesktopMenu('massages')}
              onMouseLeave={() => setOpenDesktopMenu(null)}
            >
              <Link
                to="/massages"
                aria-expanded={openDesktopMenu === 'massages'}
                aria-controls="mega-massages"
                className={`inline-flex items-center gap-1 py-2 border-b-2 font-label text-label-lg transition-colors duration-state-change ease-state-change whitespace-nowrap ${
                  isMassagesActive
                    ? 'border-terracotta-warm text-on-surface'
                    : 'border-transparent text-on-surface-muted hover:text-on-surface'
                }`}
              >
                <span>Massages ▾</span>
              </Link>
              <div
                id="mega-massages"
                className={`${
                  openDesktopMenu === 'massages' ? 'block' : 'hidden group-hover:block group-focus-within:block'
                } absolute left-0 top-full pt-2 w-80 z-50`}
              >
                <div className="bg-surface-card border border-hairline rounded p-gutter-lg flex flex-col gap-gutter-sm shadow-sm">
                  <div className="flex items-center justify-between border-b border-hairline pb-2">
                    <span className="font-label text-label-sm uppercase text-terracotta">
                      9 Therapeutic Modalities
                    </span>
                    <Link to="/massages" className="font-label text-label-sm text-primary hover:text-primary-deep">
                      View All →
                    </Link>
                  </div>
                  <ul className="grid grid-cols-1 gap-gutter-xs pt-1">
                    {MASSAGES.map((m) => (
                      <li key={m.slug}>
                        <Link
                          to={`/massages/${m.slug}`}
                          className="block py-1 font-body text-body-md text-on-surface hover:text-primary transition-colors"
                        >
                          {m.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Facials Mega-Dropdown (16 Treatments in 2 Columns) */}
            <div
              className="relative group"
              onMouseEnter={() => setOpenDesktopMenu('facials')}
              onMouseLeave={() => setOpenDesktopMenu(null)}
            >
              <Link
                to="/facials"
                aria-expanded={openDesktopMenu === 'facials'}
                aria-controls="mega-facials"
                className={`inline-flex items-center gap-1 py-2 border-b-2 font-label text-label-lg transition-colors duration-state-change ease-state-change whitespace-nowrap ${
                  isFacialsActive
                    ? 'border-terracotta-warm text-on-surface'
                    : 'border-transparent text-on-surface-muted hover:text-on-surface'
                }`}
              >
                <span>Facials ▾</span>
              </Link>
              <div
                id="mega-facials"
                className={`${
                  openDesktopMenu === 'facials' ? 'block' : 'hidden group-hover:block group-focus-within:block'
                } absolute left-0 top-full pt-2 w-[520px] z-50`}
              >
                <div className="bg-surface-card border border-hairline rounded p-gutter-lg flex flex-col gap-gutter-sm shadow-sm">
                  <div className="flex items-center justify-between border-b border-hairline pb-2">
                    <span className="font-label text-label-sm uppercase text-terracotta">
                      16 Clinical &amp; Botanical Treatments
                    </span>
                    <Link to="/facials" className="font-label text-label-sm text-primary hover:text-primary-deep">
                      View All →
                    </Link>
                  </div>
                  <div className="grid grid-cols-2 gap-x-gutter-lg gap-y-gutter-xs pt-1">
                    {FACIALS.map((f) => (
                      <Link
                        key={f.slug}
                        to={`/facials/${f.slug}`}
                        className="block py-1 font-body text-body-md text-on-surface hover:text-primary transition-colors"
                      >
                        {f.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <NavLink to="/memberships" className={navLinkClass}>
              Memberships
            </NavLink>
            <NavLink to="/gift-certificates" className={navLinkClass}>
              Gift Certificates
            </NavLink>
            <NavLink to="/own-a-spa" className={navLinkClass}>
              Own a Spa
            </NavLink>
            <NavLink to="/locations" className={navLinkClass}>
              Find a Location
            </NavLink>
          </nav>

          {/* Right: Solid Eucalyptus Sage Pill Button + Mobile Menu Button */}
          <div className="flex items-center gap-gutter-sm shrink-0">
            <Link
              to="/book"
              className="inline-flex items-center justify-center px-gutter-lg py-3 rounded-full bg-primary text-on-primary border border-primary hover:bg-primary-deep hover:border-primary-deep transition-colors duration-state-change ease-state-change whitespace-nowrap"
            >
              <span className="font-label text-label-lg">Book Now</span>
            </Link>

            <button
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="xl:hidden w-10 h-10 rounded-full border border-hairline bg-surface-card inline-flex items-center justify-center text-on-surface hover:border-outline"
            >
              <span className="material-symbols-outlined text-xl" aria-hidden="true">
                {mobileOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Navigation Drawer */}
        {mobileOpen && (
          <div className="xl:hidden bg-surface-card border-t border-hairline px-gutter-lg py-gutter-lg flex flex-col gap-gutter-sm">
            <Link to="/" className="py-2 font-label text-label-lg text-on-surface border-b border-hairline">
              Home
            </Link>
            <Link to="/massages" className="py-2 font-label text-label-lg text-on-surface border-b border-hairline">
              Massages (9 Modalities)
            </Link>
            <Link to="/facials" className="py-2 font-label text-label-lg text-on-surface border-b border-hairline">
              Facials (16 Treatments)
            </Link>
            <Link to="/treatments" className="py-2 font-label text-label-lg text-on-surface border-b border-hairline">
              Complete 25-Treatment Menu
            </Link>
            <Link to="/memberships" className="py-2 font-label text-label-lg text-on-surface border-b border-hairline">
              Memberships
            </Link>
            <Link
              to="/gift-certificates"
              className="py-2 font-label text-label-lg text-on-surface border-b border-hairline"
            >
              Gift Certificates
            </Link>
            <Link to="/own-a-spa" className="py-2 font-label text-label-lg text-on-surface border-b border-hairline">
              Own a Spa
            </Link>
            <Link to="/locations" className="py-2 font-label text-label-lg text-on-surface">
              Find a Location
            </Link>
          </div>
        )}
      </header>
    </>
  );
}
