import { useEffect, useState, useSyncExternalStore } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, UserRound, LogOut, Phone, Mail } from 'lucide-react';
import Logo from './Logo';
import { company, navLinks } from '../data/site';
import { clearSession, getUser, subscribe } from '../lib/auth';

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const user = useSyncExternalStore(subscribe, getUser);

  // The hero is a dark photo, so the bar starts transparent only on Home.
  const overHero = location.pathname === '/' && !scrolled;
  const isActive = (path) => location.pathname === path;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Stop the page scrolling behind the open mobile drawer.
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleLogout = () => {
    clearSession();
    setIsOpen(false);
    navigate('/');
  };

  const firstName = user?.fullName?.trim().split(' ')[0] ?? 'Account';

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Utility bar — hidden on mobile and once you start scrolling. */}
      <div
        className={`hidden overflow-hidden bg-ink-950 text-white/70 transition-all duration-300 lg:block ${
          scrolled ? 'max-h-0 opacity-0' : 'max-h-12 opacity-100'
        }`}
      >
        <div className="shell flex h-10 items-center justify-between text-xs">
          <p className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-400" aria-hidden="true" />
            {company.address.serving}
          </p>
          <div className="flex items-center gap-6">
            <a href={company.phoneHref} className="flex items-center gap-1.5 transition hover:text-white">
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              {company.phone}
            </a>
            <a href={company.emailHref} className="flex items-center gap-1.5 transition hover:text-white">
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              {company.email}
            </a>
          </div>
        </div>
      </div>

      <nav
        className={`transition-all duration-300 ${
          overHero ? 'bg-transparent py-4' : 'border-b border-ink-100 bg-white/90 py-3 shadow-sm backdrop-blur-md'
        }`}
        aria-label="Main"
      >
        <div className="shell flex items-center justify-between gap-4">
          <Logo light={overHero} />
          {/* Desktop links */}
          <div className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                aria-current={isActive(link.path) ? 'page' : undefined}
                className={`relative rounded-lg px-4 py-2 font-display text-sm font-semibold transition-colors duration-200 ${
                  overHero
                    ? isActive(link.path)
                      ? 'text-white'
                      : 'text-white/75 hover:text-white'
                    : isActive(link.path)
                      ? 'text-brand-600'
                      : 'text-ink-600 hover:text-brand-600'
                }`}
              >
                {link.label}
                <span
                  className={`absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-brand-500 transition-transform duration-300 ${
                    isActive(link.path) ? 'scale-x-100' : 'scale-x-0'
                  }`}
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>

          {/* Desktop auth */}
          <div className="hidden items-center gap-3 lg:flex">
            {user ? (
              <>
                <span
                  className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${
                    overHero ? 'bg-white/15 text-white backdrop-blur' : 'bg-ink-50 text-ink-700'
                  }`}
                >
                  <UserRound className="h-4 w-4 text-brand-500" aria-hidden="true" />
                  {firstName}
                </span>
                <button
                  type="button"
                  onClick={handleLogout}
                  className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition ${
                    overHero ? 'text-white/75 hover:text-white' : 'text-ink-500 hover:text-brand-600'
                  }`}
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  Log out
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className={`rounded-full px-4 py-2 font-display text-sm font-semibold transition ${
                    overHero ? 'text-white/85 hover:text-white' : 'text-ink-600 hover:text-brand-600'
                  }`}
                >
                  Sign in
                </Link>
                <Link to="/signup" className="btn-primary !px-6 !py-2.5">
                  Get started
                </Link>
              </>
            )}
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setIsOpen((o) => !o)}
            aria-expanded={isOpen}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            className={`grid h-11 w-11 place-items-center rounded-xl transition lg:hidden ${
              overHero ? 'bg-white/15 text-white backdrop-blur' : 'bg-ink-50 text-ink-800'
            }`}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer — top-full anchors it to the header's real height,
          which changes as the utility bar collapses on scroll. */}
      <div
        className={`absolute inset-x-0 top-full h-screen lg:hidden ${isOpen ? '' : 'pointer-events-none'}`}
        aria-hidden={!isOpen}
      >
        <button
          type="button"
          tabIndex={-1}
          aria-label="Close menu"
          onClick={() => setIsOpen(false)}
          className={`absolute inset-0 bg-ink-950/40 transition-opacity duration-300 ${
            isOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <div
          className={`absolute inset-x-0 top-0 origin-top border-b border-ink-100 bg-white p-5 shadow-lift transition-all duration-300 ${
            isOpen ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'
          }`}
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                aria-current={isActive(link.path) ? 'page' : undefined}
                className={`rounded-xl px-4 py-3 font-display text-base font-semibold transition ${
                  isActive(link.path) ? 'bg-brand-50 text-brand-700' : 'text-ink-700 hover:bg-ink-50'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="mt-4 border-t border-ink-100 pt-4">
            {user ? (
              <div className="space-y-3">
                <p className="flex items-center gap-2 rounded-xl bg-ink-50 px-4 py-3 text-sm font-semibold text-ink-700">
                  <UserRound className="h-4 w-4 text-brand-500" aria-hidden="true" />
                  {user.fullName}
                </p>
                <button type="button" onClick={handleLogout} className="btn-outline w-full !text-red-600">
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  Log out
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <Link to="/login" onClick={() => setIsOpen(false)} className="btn-outline w-full">
                  Sign in
                </Link>
                <Link to="/signup" onClick={() => setIsOpen(false)} className="btn-primary w-full">
                  Get started
                </Link>
              </div>
            )}

            <a
              href={company.phoneHref}
              className="mt-4 flex items-center justify-center gap-2 text-sm font-semibold text-ink-500"
            >
              <Phone className="h-4 w-4 text-brand-500" aria-hidden="true" />
              {company.phone}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
