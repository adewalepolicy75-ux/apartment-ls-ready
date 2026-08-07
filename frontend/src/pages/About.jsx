import { Link } from 'react-router-dom';
import { Target, Eye, ShieldCheck, Users, TrendingUp, ArrowRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import { company, founder, stats } from '../data/site';

const VALUES = [
  { icon: ShieldCheck, title: 'Documentation first', text: 'We do not list an estate until its survey and title are registered. If the paperwork is not clean, it does not go on the site.' },
  { icon: Users, title: 'One adviser per client', text: 'You are not passed between departments. The person who takes your first call sees you through to allocation.' },
  { icon: TrendingUp, title: 'Build where growth is heading', text: 'We acquire along corridors where roads and power are already planned, so your land appreciates while you pay for it.' },
];

function About() {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="relative overflow-hidden bg-ink-950 pb-20 pt-40">
        <img src="/images/homeBackground3.jpeg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/80 to-ink-950/60" aria-hidden="true" />

        <div className="shell relative z-10">
          <span className="eyebrow text-brand-300">
            <span className="h-px w-6 bg-current" aria-hidden="true" />
            About us
          </span>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl">
            Helping Nigerians own property without the usual fear
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/70">
            {company.legalName} turns raw land into estates people are proud to call an
            address — with paperwork that holds up.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-24">
        <div className="shell grid items-center gap-16 lg:grid-cols-2">
          <Reveal>
            <div className="relative">
              <img
                src="/images/property1.jpeg"
                alt="A SKKU Estate development under construction"
                className="aspect-[4/3] w-full rounded-3xl object-cover shadow-lift"
              />
              <div className="absolute -bottom-8 -right-4 hidden rounded-2xl bg-brand-500 p-7 text-white shadow-glow sm:block">
                <p className="font-display text-4xl font-extrabold">
                  {new Date().getFullYear() - company.established}
                </p>
                <p className="mt-1 text-sm font-medium text-white/80">years building</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <SectionHeading
              align="left"
              eyebrow="Our story"
              title="Started because too many people were losing money to land"
            />
            <div className="mt-6 space-y-5 leading-relaxed text-ink-600">
              <p>
                We opened our doors in {company.established} after watching family and
                friends pay for plots that turned out to be disputed, double-sold, or
                simply nowhere near where they had been shown.
              </p>
              <p>
                The fix was not complicated, just unglamorous: buy land with clean titles,
                register the survey before selling a single plot, and let people pay in
                instalments they can actually sustain.
              </p>
              <p>
                Two years in, that is still the whole model. More than a hundred clients
                have taken allocation with us across Lagos and Ogun, and most of them
                came through someone who had already bought.
              </p>
            </div>

            <Link to="/for-sale" className="btn-primary mt-9">
              See our estates
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Founder */}
      <section className="bg-ink-50 py-24">
        <div className="shell">
          <Reveal>
            <figure className="mx-auto max-w-3xl text-center">
              {founder.photo ? (
                <img
                  src={founder.photo}
                  alt={`${founder.name}, ${founder.role} of ${company.name}`}
                  className="mx-auto h-24 w-24 rounded-full object-cover shadow-lift"
                />
              ) : (
                <span className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-brand-500 font-display text-2xl font-extrabold text-white shadow-glow">
                  {founder.initials}
                </span>
              )}

              <blockquote className="mt-8">
                <p className="font-display text-xl font-medium leading-relaxed text-ink-800 sm:text-2xl">
                  &ldquo;{founder.quote}&rdquo;
                </p>
              </blockquote>

              <figcaption className="mt-7">
                <span className="block font-display text-base font-bold text-ink-900">
                  {founder.name}
                </span>
                <span className="mt-1 block text-sm text-ink-500">
                  {founder.role}, {company.name}
                </span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-ink-950 py-16">
        <div className="shell">
          <dl className="grid grid-cols-2 gap-10 lg:grid-cols-4">
            {stats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 90}>
                <div className="text-center">
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="block font-display text-4xl font-extrabold text-white sm:text-5xl">
                      {stat.value}
                    </span>
                    <span className="mt-2 block text-sm text-white/60">{stat.label}</span>
                  </dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="py-24">
        <div className="shell grid gap-7 md:grid-cols-2">
          {[
            { icon: Target, title: 'Our mission', text: 'To make genuine, well-documented property ownership reachable for ordinary Nigerians — through payment plans that respect what people actually earn.' },
            { icon: Eye, title: 'Our vision', text: 'To be the developer Nigerians recommend without hesitation, at home and in the diaspora, because nothing about the process surprised them.' },
          ].map((item, i) => (
            <Reveal key={item.title} delay={i * 100}>
              <div className="card h-full p-9 hover:-translate-y-1.5 hover:shadow-lift">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-50 text-brand-600">
                  <item.icon className="h-7 w-7" aria-hidden="true" />
                </span>
                <h2 className="mt-6 font-display text-2xl font-bold text-ink-900">{item.title}</h2>
                <p className="mt-4 leading-relaxed text-ink-500">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="bg-ink-50 py-24">
        <div className="shell">
          <SectionHeading
            eyebrow="What we hold to"
            title="Three rules we do not bend"
            subtitle="They cost us deals occasionally. They are also why our subscribers keep sending us their friends."
          />

          <div className="mt-14 grid gap-7 lg:grid-cols-3">
            {VALUES.map((item, i) => (
              <Reveal key={item.title} delay={i * 90}>
                <div className="card h-full p-8 hover:-translate-y-1.5 hover:shadow-lift">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-forest-50 text-forest-600">
                    <item.icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 font-display text-lg font-bold text-ink-900">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-500">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="shell">
          <div className="rounded-4xl bg-ink-900 px-8 py-16 text-center sm:px-16">
            <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl">
              Come and see for yourself
            </h2>
            <p className="mx-auto mt-5 max-w-xl leading-relaxed text-white/65">
              Book an inspection and walk the site with an adviser. No pressure, and no
              payment expected on the day.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link to="/contact" className="btn-primary">
                Book an inspection
              </Link>
              <Link to="/for-sale" className="btn-ghost-light">
                Browse properties
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
