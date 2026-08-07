// Shared listings used by the Home page and both the Buy and Rent pages, so a
// property looks identical wherever it appears.
//
// price  — number in Naira. Sale = total, Rent = per year.
// size   — plot/floor area in square metres.
// beds/baths are null for bare land.

export const properties = [
  {
    id: 1,
    slug: 'skku-gardens-plots',
    title: 'SKKU Gardens Plots',
    category: 'Land',
    type: 'sale',
    estate: 'SKKU Gardens',
    location: 'Simawa, Ogun',
    state: 'Ogun',
    price: 3_500_000,
    beds: null,
    baths: null,
    size: 300,
    tag: 'Best seller',
    featured: true,
    images: ['/images/forSale1.png', '/images/forSale2.png', '/images/forSale3.png'],
    amenities: ['C of O title', 'Paved road network', 'Perimeter fence', '24/7 security'],
    summary:
      'Fully serviced residential plots on the Lagos–Ibadan corridor, with a 24-month payment plan and instant allocation on completion.',
  },
  {
    id: 2,
    slug: 'ikoyi-signature-villa',
    title: 'Signature 5-Bedroom Villa',
    category: 'Duplex',
    type: 'sale',
    estate: 'SKKU Court',
    location: 'Ikoyi, Lagos',
    state: 'Lagos',
    price: 265_000_000,
    beds: 5,
    baths: 6,
    size: 640,
    tag: 'Luxury',
    featured: true,
    images: ['/images/a.jpeg', '/images/b.jpeg', '/images/apartment2.jpeg'],
    amenities: ['Private pool', 'Fitted kitchen', 'Solar inverter', 'Boys quarters'],
    summary:
      'A detached villa on 640sqm with a private pool, staff quarters and a fully fitted kitchen, minutes from Banana Island.',
  },
  {
    id: 3,
    slug: 'vi-sky-apartment',
    title: '3-Bedroom Sky Apartment',
    category: 'Apartment',
    type: 'sale',
    estate: 'SKKU Residences',
    location: 'Victoria Island, Lagos',
    state: 'Lagos',
    price: 128_000_000,
    beds: 3,
    baths: 3,
    size: 210,
    tag: 'New listing',
    featured: true,
    images: ['/images/apartment1.jpeg', '/images/apartment3.jpeg', '/images/apartment4.jpeg'],
    amenities: ['Ocean view', 'Lift access', 'Gym & lounge', 'Ample parking'],
    summary:
      'Bright corner apartment with an ocean-facing balcony, lift access and a residents-only gym on the ground floor.',
  },
  {
    id: 4,
    slug: 'mowe-skku-gardens-plots',
    title: 'SKKU Gardens Phase 2 Plots',
    category: 'Land',
    type: 'sale',
    estate: 'SKKU Gardens',
    location: 'Mowe, Ogun',
    state: 'Ogun',
    price: 2_200_000,
    beds: null,
    baths: null,
    size: 300,
    tag: 'Flexible plan',
    featured: true,
    images: ['/images/g.jpeg', '/images/h.jpeg', '/images/i.jpeg'],
    amenities: ['Registered survey', 'Drainage system', 'Street lights', 'Green areas'],
    summary:
      'Entry-level plots with a registered survey and a 12-month spread, ideal for a first land purchase.',
  },
  {
    id: 5,
    slug: 'lekki-terrace-duplex',
    title: '4-Bedroom Terrace Duplex',
    category: 'Terrace',
    type: 'sale',
    estate: 'SKKU Beach Estate',
    location: 'Lekki, Lagos',
    state: 'Lagos',
    price: 96_500_000,
    beds: 4,
    baths: 4,
    size: 280,
    tag: 'Off-plan',
    featured: true,
    images: ['/images/d.jpeg', '/images/e.jpeg', '/images/f.jpeg'],
    amenities: ['Beach access', 'Smart locks', 'Treated water', 'Playground'],
    summary:
      'Off-plan terrace units inside a gated beachfront community, with staged payments tied to construction milestones.',
  },
  {
    id: 6,
    slug: 'ikorodu-detached-bungalow',
    title: '3-Bedroom Detached Bungalow',
    category: 'Bungalow',
    type: 'sale',
    estate: 'SKKU Gardens',
    location: 'Ikorodu, Lagos',
    state: 'Lagos',
    price: 58_000_000,
    beds: 3,
    baths: 3,
    size: 320,
    tag: 'Move-in ready',
    featured: false,
    images: ['/images/j.jpeg', '/images/k.jpeg', '/images/l.jpeg'],
    amenities: ['Fitted kitchen', 'Borehole', 'Car port', 'Gated access'],
    summary:
      'Completed bungalow with title documents ready for transfer, set in a quiet family estate on the Lagos–Ibadan corridor.',
  },
  {
    id: 7,
    slug: 'magodo-smart-home',
    title: 'Smart 4-Bedroom Home',
    category: 'Duplex',
    type: 'sale',
    estate: 'SKKU Court',
    location: 'Magodo, Lagos',
    state: 'Lagos',
    price: 184_000_000,
    beds: 4,
    baths: 5,
    size: 420,
    tag: 'Smart home',
    featured: false,
    images: ['/images/c.jpeg', '/images/property1.jpeg', '/images/b.jpeg'],
    amenities: ['Home automation', 'Solar backup', 'CCTV', 'Landscaped garden'],
    summary:
      'App-controlled lighting, climate and access on a landscaped 420sqm plot in a well-established neighbourhood.',
  },
  {
    id: 8,
    slug: 'ikeja-retail-units',
    title: 'Commercial Plaza Units',
    category: 'Commercial',
    type: 'sale',
    estate: 'SKKU Residences',
    location: 'Ikeja, Lagos',
    state: 'Lagos',
    price: 145_000_000,
    beds: null,
    baths: 4,
    size: 480,
    tag: 'Investment',
    featured: false,
    images: ['/images/homeBackground.jpeg', '/images/homeBackground2.jpeg', '/images/homeBackground3.jpeg'],
    amenities: ['Main road frontage', 'Dedicated power', 'Loading bay', 'Tenant parking'],
    summary:
      'Ground-floor retail units on a busy road frontage, sold with a projected rental yield of 11% per annum.',
  },

  // ---------- Rentals (price is per year, the Nigerian standard) ----------
  {
    id: 9,
    slug: 'rent-ikeja-serviced-apartment',
    title: 'Serviced 2-Bedroom Apartment',
    category: 'Apartment',
    type: 'rent',
    estate: 'SKKU Residences',
    location: 'Ikeja GRA, Lagos',
    state: 'Lagos',
    price: 6_500_000,
    beds: 2,
    baths: 2,
    size: 145,
    tag: 'Serviced',
    featured: true,
    images: ['/images/LagRoomView1.jpg', '/images/LagRoomView2.jpg', '/images/LagRoomView3.jpg'],
    amenities: ['24hr power', 'Cleaning service', 'Secure parking', 'Water treatment'],
    summary:
      'Fully serviced apartment with uninterrupted power and weekly cleaning included in the service charge.',
  },
  {
    id: 10,
    slug: 'rent-lekki-waterfront-flat',
    title: 'Waterfront 3-Bedroom Flat',
    category: 'Apartment',
    type: 'rent',
    estate: 'SKKU Beach Estate',
    location: 'Lekki Phase 1, Lagos',
    state: 'Lagos',
    price: 11_000_000,
    beds: 3,
    baths: 3,
    size: 190,
    tag: 'Waterfront',
    featured: true,
    images: ['/images/LagRoomView4.jpg', '/images/LagRoomView5.jpg', '/images/apartment2.jpeg'],
    amenities: ['Lagoon view', 'Gym access', 'Rooftop lounge', 'Concierge'],
    summary:
      'Lagoon-facing flat with a rooftop lounge, on-site gym and a concierge desk in the lobby.',
  },
  {
    id: 11,
    slug: 'rent-magodo-family-duplex',
    title: '4-Bedroom Family Duplex',
    category: 'Duplex',
    type: 'rent',
    estate: 'SKKU Court',
    location: 'Magodo, Lagos',
    state: 'Lagos',
    price: 8_200_000,
    beds: 4,
    baths: 4,
    size: 300,
    tag: 'Family favourite',
    featured: true,
    images: ['/images/e.jpeg', '/images/f.jpeg', '/images/g.jpeg'],
    amenities: ['Large garden', 'Double car port', 'Borehole', 'Estate security'],
    summary:
      'Spacious duplex with a walled garden and double car port, on a quiet street inside a serviced estate.',
  },
  {
    id: 12,
    slug: 'rent-mowe-studio',
    title: 'Modern Studio Apartment',
    category: 'Studio',
    type: 'rent',
    estate: 'SKKU Gardens',
    location: 'Mowe, Ogun',
    state: 'Ogun',
    price: 1_450_000,
    beds: 1,
    baths: 1,
    size: 58,
    tag: 'Great value',
    featured: false,
    images: ['/images/apartment3.jpeg', '/images/apartment4.jpeg', '/images/h.jpeg'],
    amenities: ['Fitted kitchenette', 'Prepaid meter', 'Wi-Fi ready', 'Gated compound'],
    summary:
      'Compact, well-finished studio with a prepaid meter and fibre already run to the building.',
  },
  {
    id: 13,
    slug: 'rent-yaba-executive-flat',
    title: 'Executive 3-Bedroom Flat',
    category: 'Apartment',
    type: 'rent',
    estate: 'SKKU Residences',
    location: 'Yaba, Lagos',
    state: 'Lagos',
    price: 5_400_000,
    beds: 3,
    baths: 3,
    size: 165,
    tag: 'Newly built',
    featured: false,
    images: ['/images/i.jpeg', '/images/j.jpeg', '/images/k.jpeg'],
    amenities: ['Standby generator', 'Ensuite rooms', 'Visitor parking', 'CCTV'],
    summary:
      'Newly completed flat with all rooms ensuite and a shared standby generator for the block.',
  },
  {
    id: 14,
    slug: 'rent-ogun-townhouse',
    title: '3-Bedroom Townhouse',
    category: 'Terrace',
    type: 'rent',
    estate: 'SKKU Gardens',
    location: 'Simawa, Ogun',
    state: 'Ogun',
    price: 2_800_000,
    beds: 3,
    baths: 3,
    size: 175,
    tag: 'Quiet estate',
    featured: false,
    images: ['/images/l.jpeg', '/images/a.jpeg', '/images/d.jpeg'],
    amenities: ['Green surroundings', 'Play area', 'Treated water', 'Gate house'],
    summary:
      'Family townhouse in a low-density estate with green spaces and a children’s play area.',
  },
];

// The four estates, used for the "where we build" grid on the Home page.
const ESTATE_META = [
  { name: 'SKKU Gardens', place: 'Simawa & Mowe, Ogun', image: '/images/forSale1.png' },
  { name: 'SKKU Court', place: 'Ikoyi & Magodo, Lagos', image: '/images/a.jpeg' },
  { name: 'SKKU Beach Estate', place: 'Lekki, Lagos', image: '/images/homeBackground3.jpeg' },
  { name: 'SKKU Residences', place: 'Ikeja, Yaba & V.I., Lagos', image: '/images/homeBackground2.jpeg' },
];

// Counts are derived from the listings above, so the grid can never claim a
// number the site cannot actually show you.
export const estates = ESTATE_META.map((estate) => ({
  ...estate,
  count: properties.filter((p) => p.estate === estate.name).length,
}));

export const testimonials = [
  {
    id: 1,
    name: 'Adeola Ogunlesi',
    role: 'Business executive, Lagos',
    initials: 'AO',
    rating: 5,
    text: 'I paid over 18 months without stress and my allocation came through exactly when they said it would. The documentation was clean, which is what I was most worried about.',
  },
  {
    id: 2,
    name: 'Funke Adeyemi',
    role: 'Entrepreneur, Ogun',
    initials: 'FA',
    rating: 5,
    text: 'I got site photos every month while I was abroad. I inspected once I landed and it matched everything I had been shown.',
  },
  {
    id: 3,
    name: 'Dr. Ibrahim Bello',
    role: 'Medical doctor, Lagos',
    initials: 'IB',
    rating: 5,
    text: 'What sold me was the survey and the C of O being ready before I signed. Second plot with them and I have recommended two colleagues.',
  },
];

export const paymentPlans = [
  {
    name: 'Outright',
    discount: 'Up to 10% off',
    duration: 'Pay in full',
    description: 'Best price per plot, with title documents processed immediately.',
    perks: ['Highest discount', 'Instant allocation', 'Free documentation'],
    featured: false,
  },
  {
    name: 'Flexible',
    discount: 'Most popular',
    duration: '6 – 24 months',
    description: 'Spread payments monthly at a fixed price with no interest added.',
    perks: ['Price locked at signing', 'No interest', 'Allocation on completion'],
    featured: true,
  },
  {
    name: 'Diaspora',
    discount: 'Built for abroad',
    duration: '12 – 36 months',
    description: 'Pay in instalments from anywhere, with monthly progress reports.',
    perks: ['Remote inspection videos', 'Dedicated account officer', 'Power of attorney support'],
    featured: false,
  },
];

export const buyingSteps = [
  { step: '01', title: 'Talk to an adviser', text: 'Tell us your budget and where you want to be. We shortlist what actually fits.' },
  { step: '02', title: 'Inspect the site', text: 'Visit in person on a scheduled inspection day, or get a walkthrough video if you are abroad.' },
  { step: '03', title: 'Pick a payment plan', text: 'Pay outright or spread it over up to 36 months at a price locked in on the day you sign.' },
  { step: '04', title: 'Get allocated', text: 'Receive your allocation and title documents once payment is complete. Then build.' },
];

/** ₦12,500,000 → "₦12.5M". Keeps cards readable at a glance. */
export function formatPriceShort(value) {
  if (value >= 1_000_000_000) return `₦${(value / 1_000_000_000).toFixed(1).replace(/\.0$/, '')}B`;
  if (value >= 1_000_000) return `₦${(value / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
  if (value >= 1_000) return `₦${Math.round(value / 1_000)}K`;
  return `₦${value}`;
}

/** ₦12,500,000 in full, for detail rows where precision matters. */
export function formatPriceFull(value) {
  return `₦${value.toLocaleString('en-NG')}`;
}
