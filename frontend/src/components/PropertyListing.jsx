import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, SlidersHorizontal, X, Phone } from 'lucide-react';
import PropertyCard from './PropertyCard';
import Reveal from './Reveal';
import { properties } from '../data/properties';
import { company } from '../data/site';

const SORTS = [
  { key: 'featured', label: 'Featured first' },
  { key: 'low', label: 'Price: low to high' },
  { key: 'high', label: 'Price: high to low' },
];

/**
 * Shared Buy/Rent page. `type` picks which slice of the catalogue to show;
 * everything else — filters, sorting, empty state — is identical by design.
 */
function PropertyListing({ type, eyebrow, title, subtitle, heroImage }) {
  const pool = useMemo(() => properties.filter((p) => p.type === type), [type]);

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [state, setState] = useState('All');
  const [sort, setSort] = useState('featured');
  const [filtersOpen, setFiltersOpen] = useState(false);

  const categories = useMemo(
    () => ['All', ...new Set(pool.map((p) => p.category))],
    [pool],
  );
  const states = useMemo(() => ['All', ...new Set(pool.map((p) => p.state))], [pool]);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();

    const filtered = pool.filter((p) => {
      const matchesQuery =
        !needle ||
        p.title.toLowerCase().includes(needle) ||
        p.location.toLowerCase().includes(needle) ||
        p.estate.toLowerCase().includes(needle);
      const matchesCategory = category === 'All' || p.category === category;
      const matchesState = state === 'All' || p.state === state;
      return matchesQuery && matchesCategory && matchesState;
    });

    // Copy before sorting so the source array is never mutated.
    return [...filtered].sort((a, b) => {
      if (sort === 'low') return a.price - b.price;
      if (sort === 'high') return b.price - a.price;
      return Number(b.featured) - Number(a.featured);
    });
  }, [pool, query, category, state, sort]);

  const hasActiveFilters = query || category !== 'All' || state !== 'All';

  const resetFilters = () => {
    setQuery('');
    setCategory('All');
    setState('All');
  };

  return (
    <div className="bg-white">
      {/* Page header */}
      <section className="relative overflow-hidden bg-ink-950 pb-16 pt-40">
        <img src={heroImage} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/80 to-ink-950/60" aria-hidden="true" />

        <div className="shell relative z-10">
          <span className="eyebrow text-brand-300">
            <span className="h-px w-6 bg-current" aria-hidden="true" />
            {eyebrow}
          </span>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/70">{subtitle}</p>
        </div>
      </section>

      {/* Filter bar — top-16 clears the fixed navbar. */}
      <section className="sticky top-16 z-30 border-b border-ink-100 bg-white/95 py-4 backdrop-blur-md">
        <div className="shell">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex min-w-0 flex-1 items-center gap-3 rounded-full bg-ink-50 px-4 py-3">
              <Search className="h-4 w-4 shrink-0 text-brand-500" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by estate, city or area"
                aria-label="Search properties"
                className="w-full bg-transparent text-sm font-medium text-ink-900 placeholder:text-ink-400 focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={() => setFiltersOpen((o) => !o)}
              aria-expanded={filtersOpen}
              className="btn-outline !px-5 !py-3 lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              Filters
            </button>

            <div className={`${filtersOpen ? 'flex' : 'hidden'} w-full flex-wrap gap-3 lg:flex lg:w-auto`}>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                aria-label="Filter by property type"
                className="flex-1 rounded-full bg-ink-50 px-5 py-3 text-sm font-medium text-ink-700 focus:outline-none lg:flex-none"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c === 'All' ? 'All property types' : c}
                  </option>
                ))}
              </select>

              <select
                value={state}
                onChange={(e) => setState(e.target.value)}
                aria-label="Filter by state"
                className="flex-1 rounded-full bg-ink-50 px-5 py-3 text-sm font-medium text-ink-700 focus:outline-none lg:flex-none"
              >
                {states.map((s) => (
                  <option key={s} value={s}>
                    {s === 'All' ? 'All states' : s}
                  </option>
                ))}
              </select>

              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                aria-label="Sort results"
                className="flex-1 rounded-full bg-ink-50 px-5 py-3 text-sm font-medium text-ink-700 focus:outline-none lg:flex-none"
              >
                {SORTS.map((s) => (
                  <option key={s.key} value={s.key}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-3 text-sm text-ink-500">
            <span aria-live="polite">
              <strong className="font-semibold text-ink-900">{results.length}</strong>{' '}
              {results.length === 1 ? 'property' : 'properties'} available
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 font-semibold text-brand-600 hover:text-brand-700"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                Clear filters
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-16">
        <div className="shell">
          {results.length > 0 ? (
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((property, i) => (
                <Reveal key={property.id} delay={Math.min(i, 5) * 70}>
                  <PropertyCard property={property} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mx-auto max-w-md rounded-3xl border border-dashed border-ink-200 p-14 text-center">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-ink-50">
                <Search className="h-6 w-6 text-ink-400" aria-hidden="true" />
              </span>
              <h2 className="mt-6 font-display text-xl font-bold text-ink-900">
                Nothing matches that yet
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-500">
                Try widening your filters, or tell us what you are looking for and we will
                call you when something fits.
              </p>
              <button type="button" onClick={resetFilters} className="btn-primary mt-7">
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Help band */}
      <section className="border-t border-ink-100 bg-ink-50 py-16">
        <div className="shell flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
          <div>
            <h2 className="font-display text-2xl font-bold text-ink-900">
              Not sure which one fits your budget?
            </h2>
            <p className="mt-2 text-ink-500">
              Speak to an adviser and get a shortlist within 24 hours.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <a href={company.phoneHref} className="btn-outline">
              <Phone className="h-4 w-4" aria-hidden="true" />
              {company.phone}
            </a>
            <Link to="/contact" className="btn-primary">
              Book an inspection
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default PropertyListing;
