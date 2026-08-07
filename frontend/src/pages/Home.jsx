import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search, MapPin, ArrowRight, ShieldCheck, Handshake, KeyRound, Wallet,
  BadgeCheck, Star, Quote, Phone, ArrowUpRight, Check,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import PropertyCard from '../components/PropertyCard';
import Reveal from '../components/Reveal';
import { company, stats } from '../data/site';
import { properties, estates, testimonials, paymentPlans, buyingSteps } from '../data/properties';

const HERO_SLIDES = [
  { image: '/images/homeBackground.jpeg', estate: 'SKKU Gardens', place: 'Simawa, Ogun' },
  { image: '/images/a.jpeg', estate: 'SKKU Court', place: 'Ikoyi, Lagos' },
  { image: '/images/homeBackground3.jpeg', estate: 'SKKU Beach Estate', place: 'Lekki, Lagos' },
];

const WHY_US = [
  { icon: ShieldCheck, title: 'Verified titles', text: 'Every estate comes with a registered survey and title documents you can independently verify before you pay a naira.' },
  { icon: Wallet, title: 'Payment plans that fit', text: 'Spread the cost over up to 36 months at a price locked in on signing day. No hidden interest, no moving targets.' },
  { icon: KeyRound, title: 'Allocation you can trust', text: 'Your plot is physically allocated and beaconed on completion, not promised on paper for some later date.' },
  { icon: Handshake, title: 'One adviser throughout', text: 'The same person handles you from first call to handover, so you never re-explain your situation to anyone.' },
];

function Home() {
  const [slide, setSlide] = useState(0);
  const [dealType, setDealType] = useState('sale');

  useEffect(() => {
    const timer = setInterval(() => setSlide((s) => (s + 1) % HERO_SLIDES.length), 6000);
    return () => clearInterval(timer);
  }, []);

  const featured = properties.filter((p) => p.type === dealType && p.featured).slice(0, 6);

  return (
    <div>
      {/* ---------------------------------------------------------------- Hero */}
      <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-ink-950">
        {HERO_SLIDES.map((item, i) => (
          <div
            key={item.image}
            className={`absolute inset-0 transition-opacity duration-[1400ms] ${i === slide ? 'opacity-100' : 'opacity-0'}`}
            aria-hidden={i !== slide}
          >
            <img
              src={item.image}
              alt=""
              className={`h-full w-full object-cover ${i === slide ? 'animate-ken-burns' : ''}`}
            />
          </div>
        ))}

        {/* Two layered scrims: vertical for text, horizontal for the left column. */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/70 to-ink-950/40" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950/80 to-transparent" aria-hidden="true" />

        <div className="shell relative z-10 pb-16 pt-32">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 font-display text-xs font-semibold uppercase tracking-[0.15em] text-white backdrop-blur">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-400" aria-hidden="true" />
              {company.address.serving} · Est. {company.established}
            </span>

            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.08] text-white sm:text-6xl lg:text-7xl">
              Own land you can
              <span className="relative ml-3 inline-block text-brand-400">
                actually build on
                <svg viewBox="0 0 300 12" className="absolute -bottom-2 left-0 w-full text-brand-500" fill="none" aria-hidden="true">
                  <path d="M2 9C60 3 120 2 298 6" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/75">
              Verified homes, plots and estates in Lagos and Ogun — with clean titles,
              flexible payment plans and one adviser who stays with you from the first
              call to the day you get your keys.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link to="/for-sale" className="btn-primary">
                Browse properties
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a href={company.phoneHref} className="btn-ghost-light">
                <Phone className="h-4 w-4" aria-hidden="true" />
                Talk to an adviser
              </a>
            </div>

            {/* Which estate the current slide is showing. */}
            <div className="mt-12 flex items-center gap-4">
              <div className="flex gap-2">
                {HERO_SLIDES.map((item, i) => (
                  <button
                    key={item.image}
                    type="button"
                    onClick={() => setSlide(i)}
                    aria-label={`Show ${item.estate}`}
                    aria-current={i === slide}
                    className={`h-1 rounded-full transition-all duration-500 ${
                      i === slide ? 'w-10 bg-brand-400' : 'w-4 bg-white/30 hover:bg-white/60'
                    }`}
                  />
                ))}
              </div>
              <p className="flex items-center gap-1.5 text-sm text-white/60">
                <MapPin className="h-3.5 w-3.5 text-brand-400" aria-hidden="true" />
                {HERO_SLIDES[slide].estate} · {HERO_SLIDES[slide].place}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- Search + stats */}
      <section className="relative z-20 -mt-14">
        <div className="shell">
          <div className="rounded-3xl bg-white p-2 shadow-lift">
            <form
              onSubmit={(e) => e.preventDefault()}
              className="grid gap-2 lg:grid-cols-[1.4fr_1fr_1fr_auto]"
            >
              <div className="flex items-center gap-3 rounded-2xl bg-ink-50 px-4 py-3.5">
                <Search className="h-5 w-5 shrink-0 text-brand-500" aria-hidden="true" />
                <input
                  type="text"
                  placeholder="Estate, city or area"
                  aria-label="Search by estate, city or area"
                  className="w-full bg-transparent text-sm font-medium text-ink-900 placeholder:text-ink-400 focus:outline-none"
                />
              </div>

              <select
                aria-label="Property type"
                defaultValue=""
                className="rounded-2xl bg-ink-50 px-4 py-3.5 text-sm font-medium text-ink-700 focus:outline-none"
              >
                <option value="">Any property type</option>
                <option>Land</option>
                <option>Duplex</option>
                <option>Apartment</option>
                <option>Bungalow</option>
                <option>Commercial</option>
              </select>

              <select
                aria-label="Budget"
                defaultValue=""
                className="rounded-2xl bg-ink-50 px-4 py-3.5 text-sm font-medium text-ink-700 focus:outline-none"
              >
                <option value="">Any budget</option>
                <option>Under ₦5M</option>
                <option>₦5M – ₦50M</option>
                <option>₦50M – ₦150M</option>
                <option>Above ₦150M</option>
              </select>

              <button type="submit" className="btn-primary !rounded-2xl">
                Search
              </button>
            </form>
          </div>

          <dl className="mt-12 grid grid-cols-2 gap-8 border-y border-ink-100 py-10 lg:grid-cols-4">
            {stats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 90}>
                <div className="text-center">
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="block font-display text-4xl font-extrabold text-ink-900 sm:text-5xl">
                      {stat.value}
                    </span>
                    <span className="mt-2 block text-sm font-medium text-ink-500">{stat.label}</span>
                  </dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>
      {/* ------------------------------------------------ Featured properties */}
      <section className="py-24">
        <div className="shell">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              align="left"
              eyebrow="Featured listings"
              title="Homes and plots worth a second look"
              subtitle="A hand-picked selection from our current portfolio. Every one has been inspected, priced and documented by our team."
            />

            {/* Buy / Rent toggle — swaps the grid without a page change. */}
            <div className="flex shrink-0 items-center gap-1 rounded-full bg-ink-50 p-1.5">
              {[
                { key: 'sale', label: 'For sale' },
                { key: 'rent', label: 'For rent' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setDealType(tab.key)}
                  aria-pressed={dealType === tab.key}
                  className={`rounded-full px-6 py-2.5 font-display text-sm font-semibold transition-all duration-300 ${
                    dealType === tab.key
                      ? 'bg-ink-900 text-white shadow-md'
                      : 'text-ink-500 hover:text-ink-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((property, i) => (
              <Reveal key={property.id} delay={i * 80}>
                <PropertyCard property={property} />
              </Reveal>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link to={dealType === 'sale' ? '/for-sale' : '/for-rent'} className="btn-outline">
              View all {dealType === 'sale' ? 'properties for sale' : 'rentals'}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- Why choose us */}
      <section className="bg-ink-950 py-24 text-white">
        <div className="shell">
          <div className="grid gap-16 lg:grid-cols-[1fr_1.15fr]">
            <div>
              <SectionHeading
                align="left"
                light
                eyebrow="Why SKKU"
                title="The part most people worry about, handled"
                subtitle="Buying property in Nigeria goes wrong in a handful of predictable ways. We built our process around closing each one of them."
              />

              <div className="mt-10 flex flex-wrap items-center gap-6 rounded-2xl border border-white/10 bg-white/5 p-6">
                <div className="flex -space-x-3">
                  {['AO', 'FA', 'IB', 'CN'].map((initials) => (
                    <span
                      key={initials}
                      className="grid h-11 w-11 place-items-center rounded-full border-2 border-ink-950 bg-brand-500 font-display text-xs font-bold text-white"
                    >
                      {initials}
                    </span>
                  ))}
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-white">120+ clients</p>
                  <p className="text-sm text-white/60">have taken allocation with us since {company.established}</p>
                </div>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              {WHY_US.map((item, i) => (
                <Reveal key={item.title} delay={i * 90}>
                  <div className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/40 hover:bg-white/[0.08]">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-500/15 text-brand-400">
                      <item.icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-display text-lg font-bold text-white">{item.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/60">{item.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* ----------------------------------------------------- Estate locations */}
      <section className="py-24">
        <div className="shell">
          <SectionHeading
            eyebrow="Where we build"
            title="Where our estates sit"
            subtitle="Along the Lagos–Ibadan corridor and the Lekki–Epe axis, our estates sit where infrastructure is heading next."
          />

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {estates.map((estate, i) => (
              <Reveal key={estate.name} delay={i * 60}>
                <Link
                  to="/for-sale"
                  className="group relative block aspect-[4/5] overflow-hidden rounded-2xl"
                >
                  <img
                    src={estate.image}
                    alt={`${estate.name}, ${estate.place}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/30 to-transparent" aria-hidden="true" />

                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="font-display text-xl font-bold text-white">{estate.name}</p>
                    <p className="mt-1 text-sm text-white/70">{estate.place}</p>
                    <p className="mt-0.5 text-sm text-white/50">
                      {estate.count} {estate.count === 1 ? 'property' : 'properties'}
                    </p>
                  </div>

                  <span className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur transition-all duration-300 group-hover:opacity-100">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- How it works */}
      <section className="bg-ink-50 py-24">
        <div className="shell">
          <SectionHeading
            eyebrow="How it works"
            title="Four steps from enquiry to allocation"
            subtitle="No stage of this happens without you knowing exactly what comes next."
          />

          <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {buyingSteps.map((item, i) => (
              <Reveal key={item.step} delay={i * 90}>
                <li className="relative">
                  {/* Connector line, desktop only, not after the last step. */}
                  {i < buyingSteps.length - 1 && (
                    <span
                      className="absolute left-14 top-6 hidden h-px w-[calc(100%-2rem)] bg-ink-200 lg:block"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative grid h-12 w-12 place-items-center rounded-full bg-white font-display text-sm font-extrabold text-brand-600 shadow-card ring-1 ring-ink-100">
                    {item.step}
                  </span>
                  <h3 className="mt-6 font-display text-lg font-bold text-ink-900">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-500">{item.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* -------------------------------------------------------- Payment plans */}
      <section className="py-24">
        <div className="shell">
          <SectionHeading
            eyebrow="Payment plans"
            title="Pay the way that suits your cash flow"
            subtitle="Same property, same price on signing day. Choose the schedule, not a different deal."
          />

          <div className="mt-14 grid gap-7 lg:grid-cols-3">
            {paymentPlans.map((plan, i) => (
              <Reveal key={plan.name} delay={i * 90}>
                <div
                  className={`relative flex h-full flex-col rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1.5 ${
                    plan.featured
                      ? 'bg-ink-900 text-white shadow-lift ring-2 ring-brand-500'
                      : 'card'
                  }`}
                >
                  {plan.featured && (
                    <span className="absolute -top-3 left-8 rounded-full bg-brand-500 px-4 py-1 font-display text-[0.68rem] font-bold uppercase tracking-wider text-white">
                      Most popular
                    </span>
                  )}

                  <p className={`eyebrow ${plan.featured ? 'text-brand-300' : ''}`}>{plan.discount}</p>
                  <h3 className={`mt-3 font-display text-2xl font-extrabold ${plan.featured ? 'text-white' : 'text-ink-900'}`}>
                    {plan.name}
                  </h3>
                  <p className={`mt-1 font-display text-sm font-semibold ${plan.featured ? 'text-brand-300' : 'text-brand-600'}`}>
                    {plan.duration}
                  </p>
                  <p className={`mt-4 text-sm leading-relaxed ${plan.featured ? 'text-white/65' : 'text-ink-500'}`}>
                    {plan.description}
                  </p>

                  <ul className="mt-7 space-y-3">
                    {plan.perks.map((perk) => (
                      <li key={perk} className={`flex items-start gap-2.5 text-sm ${plan.featured ? 'text-white/80' : 'text-ink-600'}`}>
                        <Check className={`mt-0.5 h-4 w-4 shrink-0 ${plan.featured ? 'text-brand-400' : 'text-forest-500'}`} aria-hidden="true" />
                        {perk}
                      </li>
                    ))}
                  </ul>

                  <Link
                    to="/contact"
                    className={`mt-8 ${plan.featured ? 'btn-primary' : 'btn-outline'} w-full`}
                  >
                    Get this plan
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      {/* --------------------------------------------------------- Testimonials */}
      <section className="bg-ink-50 py-24">
        <div className="shell">
          <SectionHeading
            eyebrow="Client stories"
            title="What buyers say after handover"
            subtitle="Unedited feedback from subscribers who have completed payment and taken allocation."
          />

          <div className="mt-14 grid gap-7 lg:grid-cols-3">
            {testimonials.map((item, i) => (
              <Reveal key={item.id} delay={i * 90}>
                <figure className="card flex h-full flex-col p-8 hover:-translate-y-1.5 hover:shadow-lift">
                  <Quote className="h-8 w-8 text-brand-200" aria-hidden="true" />

                  <div className="mt-4 flex gap-0.5" aria-label={`${item.rating} out of 5 stars`}>
                    {Array.from({ length: item.rating }).map((_, s) => (
                      <Star key={s} className="h-4 w-4 fill-brand-400 text-brand-400" aria-hidden="true" />
                    ))}
                  </div>

                  <blockquote className="mt-5 flex-1 text-[0.95rem] leading-relaxed text-ink-600">
                    {item.text}
                  </blockquote>

                  <figcaption className="mt-7 flex items-center gap-3 border-t border-ink-100 pt-6">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ink-900 font-display text-xs font-bold text-white">
                      {item.initials}
                    </span>
                    <span className="min-w-0">
                      <span className="flex items-center gap-1.5 font-display text-sm font-bold text-ink-900">
                        <span className="truncate">{item.name}</span>
                        <BadgeCheck className="h-4 w-4 shrink-0 text-forest-500" aria-label="Verified buyer" />
                      </span>
                      <span className="block truncate text-xs text-ink-500">{item.role}</span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- Close CTA */}
      <section id="enquire" className="relative overflow-hidden py-24">
        <img
          src="/images/homeBackground2.jpeg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-ink-950/85" aria-hidden="true" />

        <div className="shell relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-3xl font-extrabold leading-tight text-white sm:text-5xl">
              Ready to see it in person?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/70">
              Inspections run every weekday and on Saturday mornings. Tell us your budget
              and we will shortlist what genuinely fits before you travel.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link to="/contact" className="btn-primary">
                Book an inspection
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a href={company.whatsappHref} target="_blank" rel="noreferrer" className="btn-ghost-light">
                Chat on WhatsApp
              </a>
            </div>

            <p className="mt-8 text-sm text-white/50">
              Or call {company.phone} — Monday to Saturday.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
