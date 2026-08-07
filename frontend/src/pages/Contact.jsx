import { useState } from 'react';
import { Phone, Mail, MapPin, Send, CircleCheck, MessageCircle, Clock, LoaderCircle, TriangleAlert } from 'lucide-react';
import Reveal from '../components/Reveal';
import { company, founder } from '../data/site';

const SUBJECTS = [
  'Book an inspection',
  'Ask about payment plans',
  'Rent a property',
  'Partnership or referral',
  'Something else',
];

const EMPTY_FORM = { name: '', email: '', phone: '', subject: SUBJECTS[0], message: '' };

function Contact() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [error, setError] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    setError('');

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/enquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus('sent');
        setForm(EMPTY_FORM);
      } else {
        setStatus('error');
        setError(data.error || 'Could not send your message. Please try again.');
      }
    } catch {
      setStatus('error');
      setError(`Could not reach the server. Please call us on ${company.phone} instead.`);
    }
  };

  const CONTACT_CARDS = [
    { icon: Phone, title: `Speak to ${founder.name}`, lines: [company.phone], note: 'Mon – Sat, 8am – 6pm', href: company.phoneHref },
    { icon: MessageCircle, title: 'WhatsApp', lines: [company.whatsapp], note: 'Fastest reply, usually minutes', href: company.whatsappHref },
    { icon: Mail, title: 'Email us', lines: [company.email], note: 'We reply within one business day', href: company.emailHref },
  ];

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="relative overflow-hidden bg-ink-950 pb-20 pt-40">
        <img src="/images/homeBackground.jpeg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/85 to-ink-950/60" aria-hidden="true" />

        <div className="shell relative z-10">
          <span className="eyebrow text-brand-300">
            <span className="h-px w-6 bg-current" aria-hidden="true" />
            Contact
          </span>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl">
            Let's find the right property for you
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/70">
            Tell us your budget and preferred location and {founder.name} will come back
            with a shortlist — usually the same day.
          </p>
        </div>
      </section>

      {/* Contact channels */}
      <section className="py-20">
        <div className="shell grid gap-6 md:grid-cols-3">
          {CONTACT_CARDS.map((card, i) => (
            <Reveal key={card.title} delay={i * 90}>
              <a
                href={card.href}
                target={card.href.startsWith('http') ? '_blank' : undefined}
                rel={card.href.startsWith('http') ? 'noreferrer' : undefined}
                className="card block h-full p-8 hover:-translate-y-1.5 hover:shadow-lift"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-600">
                  <card.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h2 className="mt-6 font-display text-lg font-bold text-ink-900">{card.title}</h2>
                {card.lines.map((line) => (
                  <p key={line} className="mt-1 break-all font-medium text-ink-700">{line}</p>
                ))}
                <p className="mt-3 text-sm text-ink-400">{card.note}</p>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Form + details */}
      <section className="pb-24">
        <div className="shell grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          {/* Enquiry form */}
          <div className="card p-8 sm:p-10">
            <h2 className="font-display text-2xl font-bold text-ink-900">Send us a message</h2>
            <p className="mt-2 text-ink-500">All fields marked with * are required.</p>

            {status === 'sent' && (
              <div
                role="status"
                className="mt-6 flex items-start gap-3 rounded-2xl border border-forest-200 bg-forest-50 p-4 text-sm text-forest-800"
              >
                <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-forest-600" aria-hidden="true" />
                <span>
                  Thanks — your message is with our team. Expect a call or email within one
                  business day.
                </span>
              </div>
            )}

            {status === 'error' && (
              <div
                role="alert"
                className="mt-6 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
              >
                <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block font-display text-sm font-semibold text-ink-800">
                    Full name *
                  </label>
                  <input
                    id="name" name="name" type="text" required
                    value={form.name} onChange={handleChange} placeholder="Adaeze Okonkwo"
                    className="w-full rounded-xl border border-ink-200 px-4 py-3 text-sm transition focus:border-brand-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="mb-2 block font-display text-sm font-semibold text-ink-800">
                    Phone number *
                  </label>
                  <input
                    id="phone" name="phone" type="tel" required
                    value={form.phone} onChange={handleChange} placeholder="0802 000 0000"
                    className="w-full rounded-xl border border-ink-200 px-4 py-3 text-sm transition focus:border-brand-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block font-display text-sm font-semibold text-ink-800">
                  Email address *
                </label>
                <input
                  id="email" name="email" type="email" required
                  value={form.email} onChange={handleChange} placeholder="you@example.com"
                  className="w-full rounded-xl border border-ink-200 px-4 py-3 text-sm transition focus:border-brand-500 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="subject" className="mb-2 block font-display text-sm font-semibold text-ink-800">
                  What is this about?
                </label>
                <select
                  id="subject" name="subject" value={form.subject} onChange={handleChange}
                  className="w-full rounded-xl border border-ink-200 bg-white px-4 py-3 text-sm transition focus:border-brand-500 focus:outline-none"
                >
                  {SUBJECTS.map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block font-display text-sm font-semibold text-ink-800">
                  Message *
                </label>
                <textarea
                  id="message" name="message" rows="5" required
                  value={form.message} onChange={handleChange}
                  placeholder="Tell us your budget, preferred location and when you'd like to inspect."
                  className="w-full resize-none rounded-xl border border-ink-200 px-4 py-3 text-sm transition focus:border-brand-500 focus:outline-none"
                />
              </div>

              <button type="submit" disabled={status === 'sending'} className="btn-primary w-full disabled:opacity-60">
                {status === 'sending' ? (
                  <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Send className="h-4 w-4" aria-hidden="true" />
                )}
                {status === 'sending' ? 'Sending…' : 'Send message'}
              </button>
            </form>
          </div>

          {/* Office details */}
          <div className="space-y-6">
            <div className="card p-8">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <MapPin className="h-6 w-6" aria-hidden="true" />
              </span>
              <h2 className="mt-6 font-display text-lg font-bold text-ink-900">Where we work</h2>
              <p className="mt-3 leading-relaxed text-ink-500">
                {company.address.serving}. Inspections are arranged at the site itself —
                call or message and we'll agree a time that suits you.
              </p>
            </div>

            <div className="card p-8">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-forest-50 text-forest-600">
                <Clock className="h-6 w-6" aria-hidden="true" />
              </span>
              <h2 className="mt-6 font-display text-lg font-bold text-ink-900">Office hours</h2>
              <dl className="mt-4 space-y-3 text-sm">
                {company.hours.map((slot) => (
                  <div key={slot.day} className="flex items-center justify-between gap-4 border-b border-ink-100 pb-3 last:border-0 last:pb-0">
                    <dt className="text-ink-500">{slot.day}</dt>
                    <dd className={`font-semibold ${slot.closed ? 'text-brand-600' : 'text-ink-900'}`}>
                      {slot.time}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="overflow-hidden rounded-2xl border border-ink-100 shadow-card">
              <iframe
                title={`Area ${company.name} serves`}
                src="https://www.google.com/maps?q=Lagos,+Nigeria&z=10&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-64 w-full border-0"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
