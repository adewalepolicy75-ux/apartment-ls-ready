/**
 * The eyebrow + title + subtitle stack that opens every section.
 * `align` centres it (default) or left-aligns for split layouts.
 * `light` switches the palette for dark sections.
 */
function SectionHeading({ eyebrow, title, subtitle, align = 'center', light = false }) {
  const centred = align === 'center';

  return (
    <div className={`${centred ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}`}>
      {eyebrow && (
        <span className={`eyebrow ${light ? 'text-brand-300' : ''}`}>
          <span className="h-px w-6 bg-current" aria-hidden="true" />
          {eyebrow}
        </span>
      )}
      <h2 className={`section-title mt-4 ${light ? 'text-white' : ''}`}>{title}</h2>
      {subtitle && (
        <p className={`mt-4 text-base leading-relaxed ${light ? 'text-white/70' : 'text-ink-500'}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default SectionHeading;
