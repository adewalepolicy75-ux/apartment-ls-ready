import { Bed, Bath, Scaling, MapPin, Heart } from 'lucide-react';
import { useState } from 'react';
import ImageCarousel from './ImageCarousel';
import { formatPriceShort } from '../data/properties';

/**
 * Listing card shared by the Home, Buy and Rent pages.
 * Rent prices carry a "/year" suffix, which is how Nigerian rent is quoted.
 */
function PropertyCard({ property }) {
  const [saved, setSaved] = useState(false);
  const isRent = property.type === 'rent';

  const specs = [
    property.beds != null && { icon: Bed, label: `${property.beds} bed${property.beds > 1 ? 's' : ''}` },
    property.baths != null && { icon: Bath, label: `${property.baths} bath${property.baths > 1 ? 's' : ''}` },
    property.size != null && { icon: Scaling, label: `${property.size}sqm` },
  ].filter(Boolean);

  return (
    <article className="card group flex h-full flex-col overflow-hidden hover:-translate-y-1.5 hover:shadow-lift">
      <div className="relative">
        <ImageCarousel images={property.images} altText={property.title} aspect="aspect-[16/11]" />

        {property.tag && (
          <span className="pointer-events-none absolute left-3 top-3 z-10 rounded-full bg-white/95 px-3 py-1 font-display text-[0.68rem] font-bold uppercase tracking-wider text-brand-700 shadow-sm backdrop-blur">
            {property.tag}
          </span>
        )}

        <button
          type="button"
          onClick={() => setSaved((s) => !s)}
          aria-label={saved ? `Remove ${property.title} from saved` : `Save ${property.title}`}
          aria-pressed={saved}
          className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-ink-500 shadow-sm backdrop-blur transition hover:bg-white hover:text-brand-600"
        >
          <Heart className={`h-4 w-4 transition ${saved ? 'fill-brand-500 text-brand-500' : ''}`} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate font-display text-lg font-bold text-ink-900" title={property.title}>
              {property.title}
            </h3>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-ink-500">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-brand-500" aria-hidden="true" />
              <span className="truncate">{property.location}</span>
            </p>
          </div>
          <span className="shrink-0 rounded-lg bg-forest-50 px-2 py-1 text-[0.68rem] font-semibold uppercase tracking-wide text-forest-700">
            {property.category}
          </span>
        </div>

        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-ink-500">{property.summary}</p>

        {specs.length > 0 && (
          <ul className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-ink-100 pt-4 text-sm text-ink-600">
            {specs.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-1.5">
                <Icon className="h-4 w-4 text-ink-400" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <p>
            <span className="font-display text-xl font-extrabold text-ink-900">
              {formatPriceShort(property.price)}
            </span>
            {isRent && <span className="text-sm font-medium text-ink-400">/year</span>}
          </p>
          <a
            href="#enquire"
            className="rounded-full bg-ink-900 px-5 py-2.5 font-display text-xs font-semibold text-white transition hover:bg-brand-500"
          >
            Enquire
          </a>
        </div>
      </div>
    </article>
  );
}

export default PropertyCard;
