import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Send } from 'lucide-react';
import Logo from './Logo';
import { company, footerLinks, socials } from '../data/site';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink-950 text-white/70">
      <div className="shell py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          {/* Brand + newsletter */}
          <div>
            <Logo light />
            <p className="mt-5 max-w-sm text-sm leading-relaxed">{company.description}</p>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-7 flex max-w-sm items-center gap-2 rounded-full border border-white/15 bg-white/5 p-1.5 focus-within:border-brand-400"
            >
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                required
                placeholder="Get new listings by email"
                className="min-w-0 flex-1 bg-transparent px-4 py-2 text-sm text-white placeholder:text-white/40 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-500 text-white transition hover:bg-brand-600"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>

            <div className="mt-7 flex items-center gap-3">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.name}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 transition hover:border-brand-500 hover:bg-brand-500 hover:text-white"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Link columns + contact */}
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {footerLinks.map((group) => (
              <div key={group.title}>
                <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
                  {group.title}
                </h3>
                <ul className="mt-4 space-y-3 text-sm">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link to={link.to} className="transition hover:text-brand-400">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div>
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
                Get in touch
              </h3>
              <ul className="mt-4 space-y-4 text-sm">
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" aria-hidden="true" />
                  <span>{company.address.short}</span>
                </li>
                <li className="flex gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" aria-hidden="true" />
                  <a href={company.phoneHref} className="transition hover:text-brand-400">
                    {company.phone}
                  </a>
                </li>
                <li className="flex gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" aria-hidden="true" />
                  <a href={company.emailHref} className="break-all transition hover:text-brand-400">
                    {company.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="shell flex flex-col items-center justify-between gap-3 py-6 text-xs sm:flex-row">
          <p>
            © {year} {company.legalName}. All rights reserved.
          </p>
          <p className="text-white/40">Built for people who want their own address.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
