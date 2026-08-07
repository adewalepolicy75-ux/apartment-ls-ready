// Single source of truth for company details. Every page and the footer read from
// here, so changing a phone number or address happens in exactly one place.

export const company = {
  name: 'SKKU Estate',
  legalName: 'SKKU Estate',
  shortName: 'SKKU',
  tagline: 'Own your dream home',
  // Drop your logo artwork into public/images/ and point these at it (e.g.
  // '/images/skku-logo.png') to replace the built-in monogram everywhere.
  // `logoLight` is used on dark backgrounds — footer, auth panels, hero navbar —
  // and falls back to `logo` when unset.
  logo: null,
  logoLight: null,
  established: 2024,
  domain: 'skkuglobal.com',
  description:
    'A real estate and property development company helping Nigerians at home and in the diaspora own genuine, well-titled land and homes through flexible payment plans.',
  phone: '+234 805 721 5622',
  phoneHref: 'tel:+2348057215622',
  whatsapp: '+234 805 721 5622',
  whatsappHref: 'https://wa.me/2348057215622',
  email: 'admin@skkuglobal.com',
  emailHref: 'mailto:admin@skkuglobal.com',
  // No street address published yet — city only.
  address: {
    city: 'Lagos',
    country: 'Nigeria',
    short: 'Lagos, Nigeria',
    serving: 'Serving Lagos and environs',
  },
  hours: [
    { day: 'Monday – Friday', time: '8:00 AM – 6:00 PM' },
    { day: 'Saturday', time: '9:00 AM – 4:00 PM' },
    { day: 'Sunday', time: 'Closed', closed: true },
  ],
};

export const founder = {
  name: 'Abdulkabir',
  role: 'Founder & CEO',
  initials: 'AK',
  // Drop a headshot into public/images/ and set the path here to replace the
  // initials avatar on the About page.
  photo: null,
  quote:
    'I started SKKU because I kept meeting people who had paid in full for land they never really owned. Every listing here has paperwork you can take to a lawyer before you part with a naira.',
};

export const stats = [
  { value: '120+', label: 'Clients served' },
  { value: '4', label: 'Estates developed' },
  { value: '2', label: 'Years in business' },
  { value: '2', label: 'States covered' },
];

export const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/for-sale', label: 'Buy' },
  { path: '/for-rent', label: 'Rent' },
  { path: '/about', label: 'About' },
  { path: '/contact', label: 'Contact' },
];

export const footerLinks = [
  {
    title: 'Properties',
    links: [
      { label: 'Homes for sale', to: '/for-sale' },
      { label: 'Homes for rent', to: '/for-rent' },
      { label: 'Land & plots', to: '/for-sale' },
      { label: 'Estate locations', to: '/for-sale' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About us', to: '/about' },
      { label: 'Contact us', to: '/contact' },
      { label: 'Our mission', to: '/about' },
      { label: 'Careers', to: '/contact' },
    ],
  },
  {
    title: 'Account',
    links: [
      { label: 'Create account', to: '/signup' },
      { label: 'Sign in', to: '/login' },
      { label: 'Book an inspection', to: '/contact' },
      { label: 'Payment plans', to: '/for-sale' },
    ],
  },
];

// lucide-react v1 no longer ships brand marks, so these are inlined as paths.
export const socials = [
  {
    name: 'Facebook',
    href: 'https://facebook.com',
    path: 'M14 9h3V6h-3a4 4 0 0 0-4 4v2H8v3h2v7h3v-7h3l1-3h-4v-2a1 1 0 0 1 1-1z',
  },
  {
    name: 'Instagram',
    href: 'https://instagram.com',
    path: 'M12 8.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4zM7.6 3h8.8A4.6 4.6 0 0 1 21 7.6v8.8a4.6 4.6 0 0 1-4.6 4.6H7.6A4.6 4.6 0 0 1 3 16.4V7.6A4.6 4.6 0 0 1 7.6 3zm9.15 3.05a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z',
  },
  {
    name: 'X',
    href: 'https://x.com',
    path: 'M17.5 3h3.1l-6.8 7.8L21.8 21h-6.2l-4.9-6.4L5.1 21H2l7.3-8.3L2.4 3h6.4l4.4 5.8L17.5 3zm-1.1 16.1h1.7L7.7 4.8H5.9l10.5 14.3z',
  },
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com',
    path: 'M6.94 5a1.94 1.94 0 1 1-3.88 0 1.94 1.94 0 0 1 3.88 0zM3.2 8.4h3.5V21H3.2V8.4zm5.7 0h3.35v1.72h.05c.47-.85 1.6-1.75 3.3-1.75 3.53 0 4.18 2.2 4.18 5.07V21h-3.5v-6.05c0-1.44-.03-3.3-2.05-3.3-2.05 0-2.37 1.57-2.37 3.2V21H8.9V8.4z',
  },
];
