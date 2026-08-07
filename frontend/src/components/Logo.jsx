import { Link } from 'react-router-dom';
import { company } from '../data/site';

/**
 * SKKU mark. `light` swaps to the dark-background treatment.
 *
 * The fallback monogram is the same artwork as public/favicon.svg — if you
 * change one, change the other so the browser tab and the header agree.
 */
function Logo({ light = false, className = '' }) {
  const artwork = light ? company.logoLight || company.logo : company.logo;

  return (
    <Link
      to="/"
      className={`group inline-flex items-center gap-2.5 ${className}`}
      aria-label={`${company.name} — home`}
    >
      {artwork ? (
        // Supplied artwork already contains the wordmark, so it replaces the
        // whole lockup rather than sitting next to a second copy of the name.
        <img src={artwork} alt={company.name} className="h-11 w-auto" />
      ) : (
        <>
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-royal-500 to-forest-600 shadow-lift transition-transform duration-300 group-hover:-rotate-6">
            <svg viewBox="0 0 100 100" className="h-6 w-6 text-white" aria-hidden="true">
              <path
                d="M68 32C68 25 59 22 50 22C41 22 32 26 32 34C32 43 41 47 50 50C59 53 68 57 68 66C68 74 59 78 50 78C41 78 32 75 32 68"
                fill="none"
                stroke="currentColor"
                strokeWidth="10"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="leading-none">
            <span
              className={`block font-display text-lg font-extrabold tracking-tight ${
                light ? 'text-white' : 'text-royal-950'
              }`}
            >
              SKKU
            </span>
            <span
              className={`block font-display text-[0.62rem] font-semibold uppercase tracking-[0.28em] ${
                light ? 'text-white/60' : 'text-forest-600'
              }`}
            >
              Estate
            </span>
          </span>
        </>
      )}
    </Link>
  );
}

export default Logo;
