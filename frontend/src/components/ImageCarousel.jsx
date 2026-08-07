import { useCallback, useState } from 'react';
import { ChevronLeft, ChevronRight, Camera } from 'lucide-react';

/**
 * Image slider with keyboard support and a photo count badge.
 * `aspect` lets callers pick the frame ratio without touching the internals.
 */
function ImageCarousel({ images = [], altText = '', aspect = 'aspect-[16/10]', rounded = '' }) {
  const [index, setIndex] = useState(0);
  // Tracking *which* slide loaded lets the shimmer reset itself when the
  // slide changes, with no effect needed.
  const [loadedIndex, setLoadedIndex] = useState(-1);
  const count = images.length;
  const loaded = loadedIndex === index;

  const prev = useCallback(() => setIndex((i) => (i === 0 ? count - 1 : i - 1)), [count]);
  const next = useCallback(() => setIndex((i) => (i === count - 1 ? 0 : i + 1)), [count]);

  if (!count) {
    return (
      <div className={`${aspect} ${rounded} flex w-full items-center justify-center bg-ink-100 text-sm text-ink-400`}>
        No image available
      </div>
    );
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prev();
    }
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      next();
    }
  };

  return (
    <div
      className={`group/carousel relative w-full overflow-hidden bg-ink-100 ${aspect} ${rounded}`}
      role="region"
      aria-roledescription="carousel"
      aria-label={`${altText} photos`}
      tabIndex={count > 1 ? 0 : -1}
      onKeyDown={onKeyDown}
    >
      {!loaded && <div className="absolute inset-0 animate-pulse bg-ink-100" aria-hidden="true" />}

      <img
        src={images[index]}
        alt={`${altText} — photo ${index + 1} of ${count}`}
        loading="lazy"
        onLoad={() => setLoadedIndex(index)}
        onError={() => setLoadedIndex(index)}
        className={`h-full w-full object-cover transition-all duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}
      />

      {/* Keeps white controls legible against bright photos. */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/45 via-transparent to-transparent" aria-hidden="true" />

      {count > 1 && (
        <>
          <button
            type="button"
            onClick={prev}
            aria-label="Previous photo"
            className="absolute left-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-ink-900 opacity-0 shadow-lg backdrop-blur transition hover:bg-white focus-visible:opacity-100 group-hover/carousel:opacity-100"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={2.5} />
          </button>

          <button
            type="button"
            onClick={next}
            aria-label="Next photo"
            className="absolute right-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-ink-900 opacity-0 shadow-lg backdrop-blur transition hover:bg-white focus-visible:opacity-100 group-hover/carousel:opacity-100"
          >
            <ChevronRight className="h-4 w-4" strokeWidth={2.5} />
          </button>

          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5">
            {images.map((src, i) => (
              <button
                key={src + i}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Go to photo ${i + 1}`}
                aria-current={i === index}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === index ? 'w-6 bg-white' : 'w-1.5 bg-white/55 hover:bg-white/80'
                }`}
              />
            ))}
          </div>

          <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-ink-950/55 px-2.5 py-1 text-[0.68rem] font-semibold text-white backdrop-blur">
            <Camera className="h-3 w-3" aria-hidden="true" />
            {index + 1}/{count}
          </span>
        </>
      )}
    </div>
  );
}

export default ImageCarousel;
