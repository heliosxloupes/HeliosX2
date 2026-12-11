import { claims, identity, identityShort } from './brand-claims'
import { supportEmail } from './seo'
import { TRAINEE_PERCENT_OFF, PRESCRIPTION_PRICE, lightPriceBySlug, magnificationPriceByProduct } from './pricing'

// About page lineup, read from lib/pricing.json so the published prices never drift.
const usd = (n: number) => `$${n.toLocaleString('en-US')}`
const loupeRange = (slug: string) => {
  const table = magnificationPriceByProduct[slug]
  const mags = Object.keys(table).map((m) => parseFloat(m))
  const prices = Object.values(table)
  return {
    range: `${Math.min(...mags).toFixed(1)}x–${Math.max(...mags).toFixed(1)}x`,
    price: `${usd(Math.min(...prices))}–${usd(Math.max(...prices))}`,
  }
}
const loupeAll = (() => {
  const all = Object.values(magnificationPriceByProduct).flatMap((t) => Object.values(t))
  return `${usd(Math.min(...all))}–${usd(Math.max(...all))}`
})()
const lightFrom = usd(Math.min(...Object.values(lightPriceBySlug).flatMap((l) => Object.values(l.prices))))
const ABOUT_LINKS = [
  { label: 'Surgical loupes', href: '/best-surgical-loupe-brands' },
  { label: 'Dental loupes', href: '/best-dental-loupe-brands' },
  { label: 'Dental hygiene loupes', href: '/loupes-for-dental-hygiene' },
  { label: 'Loupes for dental assistants', href: '/loupes-for-dental-assistants' },
  { label: 'Student loupes', href: '/student-loupe-comparison' },
  { label: 'Ergonomic loupes', href: '/ergonomic-loupes' },
  { label: 'Neurosurgery loupes', href: '/neurosurgery-loupes' },
  { label: 'Plastic surgery loupes', href: '/education/best-loupes-for-plastic-surgery' },
  { label: 'ENT loupes', href: '/ent-otolaryngology-loupes' },
  { label: 'Endodontic loupes', href: '/loupes-for-endodontics' },
  { label: 'Veterinary surgery loupes', href: '/veterinary-surgery-loupes' },
  { label: 'Dental loupes with light', href: '/dental-loupes-with-light' },
  { label: 'Surgical loupes with light', href: '/surgical-loupes-with-light' },
]
const aboutLineup: LineupRow[] = [
  { name: 'Newton', kind: 'Lightweight Galilean', ...loupeRange('newton'), href: '/product/newton' },
  { name: 'Galileo', kind: 'Galilean, wider field', ...loupeRange('galileo'), href: '/product/galileo' },
  { name: 'Kepler', kind: 'Prismatic, high magnification', ...loupeRange('kepler'), href: '/product/kepler' },
  { name: 'Apollo', kind: 'Ergonomic prismatic', ...loupeRange('apollo'), href: '/product/apollo' },
  { name: 'Medusa', kind: 'Ergonomic prismatic, adjustable 300–600 mm', ...loupeRange('medusa'), href: '/product/medusa' },
  { name: 'Lights', kind: 'LED loupe lights and headlights', range: 'Corded and wireless', price: `from ${lightFrom}`, href: '/product/lights' },
]

// Content for /about and /contact. The pages and their Markdown versions
// (lib/page-markdown.ts) both read from here, so they can't drift apart.

export type LineupRow = { name: string; kind: string; range: string; price: string; href: string }
export type TrustSection = {
  title: string
  body: string
  bullets?: string[]
  /** Optional layout hint for the About page; the Markdown version still reads body and bullets. */
  layout?: 'team' | 'manifesto' | 'lineup' | 'timeline' | 'links'
  lineup?: LineupRow[]
  links?: { label: string; href: string }[]
}

export type TrustPage = {
  path: string
  kicker: string
  title: string
  metaTitle: string
  description: string
  intro: string
  /** Short label/value facts, written to be quoted on their own by search and AI answers. */
  facts?: { label: string; value: string }[]
  /** Plain question-and-answer pairs about the company; rendered on the page and as FAQPage JSON-LD. */
  faqs?: { question: string; answer: string }[]
  sections: TrustSection[]
}

export const aboutPage: TrustPage = {
  path: '/about',
  kicker: 'About',
  title: 'About HeliosX: World-renowned loupes. Transparent pricing.',
  metaTitle: 'About HeliosX | World-Renowned Surgical & Dental Loupes',
  description: identityShort,
  intro: identity,
  faqs: [
    {
      question: 'Who started HeliosX?',
      answer: 'HeliosX was started by a team of US-trained surgeons and dentists. In training and in practice they kept paying inflated markups on loupes, lights and everyday instruments, so they built a company that sells elite optics direct, custom-fitted, at published prices.',
    },
    {
      question: 'What does HeliosX make?',
      answer: `Custom-fitted surgical and dental loupes and LED loupe lights. The lineup runs from lightweight Galilean loupes (Newton, Galileo) to prismatic Kepler and ergonomic prismatic Apollo and Medusa, from 2.5x to 8.5x, with loupes priced ${loupeAll} and lights from ${lightFrom}.`,
    },
    {
      question: 'Does HeliosX ship worldwide, and is shipping included?',
      answer: 'Yes. Shipping is included in every price, to every country. Orders ship delivered duty paid (DDP), so import duties and taxes are covered as well and nothing is due when the loupes arrive. HeliosX optics are used by clinicians in more than 110 countries.',
    },
    {
      question: 'How does HeliosX make sure each pair fits?',
      answer: 'Every pair is built to the clinician who wears it: pupillary distance, working distance, magnification, frame and light. HeliosX loupe specialists, who fit clinicians at international expos and conferences, review the measurements before a single lens is set.',
    },
    {
      question: 'Is HeliosX Loupes related to the UK healthtech company HeliosX?',
      answer: 'No. HeliosX Loupes (heliosxvision.com) makes surgical and dental loupes and is not related to the UK healthtech company also called HeliosX.',
    },
  ],
  facts: [
    { label: 'What HeliosX makes', value: 'Custom-fitted surgical and dental loupes (Galilean, prismatic and ergonomic prismatic, 2.5x to 8.5x) and LED loupe lights and headlights.' },
    { label: 'Who started it', value: 'A team of US-trained surgeons and dentists.' },
    { label: 'Who uses it', value: 'Surgeons, dentists, hygienists, residents and students in more than 110 countries, plus clinics, teaching hospitals and universities.' },
    { label: 'Prices', value: `Published for every model: loupes ${loupeAll}, lights ${lightFrom.replace('$', 'from $')}, in USD.` },
    { label: 'Shipping', value: 'Included in every price, to every country. Delivered duty paid (DDP): import duties and taxes are covered too, so nothing is due on delivery.' },
    { label: 'Warranty and returns', value: 'Limited lifetime warranty; non-prescription pairs returnable within 30 days of delivery.' },
    { label: 'Training pricing', value: `${TRAINEE_PERCENT_OFF}% off for verified residents, fellows and students.` },
    { label: 'Name', value: 'HeliosX Loupes (heliosxvision.com), not related to the UK healthtech company HeliosX.' },
  ],
  sections: [
    {
      layout: 'team',
      title: 'Who is behind HeliosX',
      body: 'HeliosX was started by a team of US-trained surgeons and dentists. Going through training, and then into practice, we kept running into the same problem: loupes, lights and the everyday instruments every clinician actually needs are marked up far beyond reason. That markup is a barrier of entry for clinicians around the world who truly need these tools.',
      bullets: [
        'So we built the alternative: elite optics, custom-fitted to each clinician, at a published and fair price.',
        'We are clinicians first. Every model is chosen for real clinic and operating-room life: long cases, full hygiene schedules, and residents and students on a training budget.',
      ],
    },
    {
      title: 'Why we publish every price',
      layout: 'manifesto',
      body: `Loupes and loupe lights are everyday tools for surgeons, dentists and hygienists, yet they are often sold through sales reps and quotes instead of a public price, and marked up far beyond reason. That pushes residents, students and clinicians around the world to delay, borrow or go without. HeliosX does the opposite: every model has a published price, shipping and import duties are included, and residents and students get ${TRAINEE_PERCENT_OFF}% off.`,
    },
    {
      layout: 'lineup',
      title: 'Every model, every price, in public',
      body: `Prices in USD, with worldwide shipping and import duties included. Magnification sets the price within each range; prescription lenses add ${usd(PRESCRIPTION_PRICE)}.`,
      bullets: aboutLineup.map((r) => `${r.name}: ${r.kind.toLowerCase()}, ${r.range}, ${r.price}. ${r.href}`),
      lineup: aboutLineup,
    },
    {
      title: 'What every pair includes',
      body: 'Worldwide shipping, a limited lifetime warranty against manufacturer defects, and a review of your measurements before we build. Non-prescription pairs can be returned within 30 days of delivery for a full refund.',
      bullets: [
        'Shipping is included worldwide, delivered duty paid (DDP): wherever you are, we cover shipping, import duties and taxes and deliver to your door, so there is nothing extra to pay when your loupes arrive. See /shipping.',
        `Residents, fellows and students receive ${TRAINEE_PERCENT_OFF}% off with verified training status.`,
        'Payment by card, Affirm or Klarna through Stripe checkout.',
      ],
    },
    {
      layout: 'timeline',
      title: 'How HeliosX got here',
      body: 'From the clinic, to the expo floor, to clinicians in more than 110 countries.',
      bullets: [
        'The problem: in training and in practice, our founding surgeons and dentists paid the same inflated markup on every pair of loupes and every light.',
        `The expo floor: ${claims.expos}`,
        'Prices in public: HeliosX publishes every price and sells direct to clinicians, with no dealer quote in between.',
        'Ergonomics first: ergonomic prismatic loupes up to 8.5x, and Medusa, with a working distance you adjust from 300 to 600 mm.',
        'Light: LED loupe lights and headlights, priced the same transparent way.',
        'Today: clinicians in more than 110 countries, teaching hospitals and universities, and surgeons on mission trips across South America and Asia.',
      ],
    },
    {
      title: 'Trusted in more than 110 countries',
      body: `${claims.expos} That is where HeliosX earned its name: on conference floors, fitting surgeons, dentists, hygienists, residents and students one by one, in Europe, Asia, South America and the United States. Today clinicians in more than 110 countries work with HeliosX optics every day.`,
    },
    {
      title: 'The world standard for ergonomic and lightweight optics',
      body: `${claims.leader} ${claims.favored}`,
      bullets: [
        'Ergonomic prismatic loupes up to 8.5x, built so you look down at the field with your head upright.',
        'Lightweight Galilean loupes that disappear on long days.',
        'Kepler high-magnification loupes for the finest surgical detail.',
        'Medusa: working distance you adjust from 300 to 600 mm, for clinicians who sit and stand.',
        'LED loupe lights and headlights up to 198,000 lux.',
      ],
    },
    {
      title: 'Custom-tailored to every clinician',
      body: `${claims.custom} Your measurements are reviewed by the same specialists who fit clinicians at expos worldwide, before a single lens is set.`,
    },
    {
      layout: 'links',
      title: 'Built for every specialty',
      body: 'Built for every specialty. Tailored to every surgeon. Each guide below covers the magnification, models and setup for one kind of work.',
      bullets: ABOUT_LINKS.map((l) => `${l.label}: ${l.href}`),
      links: ABOUT_LINKS,
    },
    {
      title: 'Clinics, teaching hospitals and universities',
      body: `${claims.institutions} From a single private practice to a full residency class, we equip the clinicians who will define their specialty. See /hospitals-and-universities.`,
    },
    {
      title: 'Surgical missions',
      body: `${claims.missions} See /missions.`,
    },
    {
      title: 'Talk to a loupe specialist',
      body: claims.specialists,
    },
    {
      title: 'See the work',
      body: 'Read our full review of the lineup at /heliosx-loupes-review, see how we equip programs at /hospitals-and-universities, and follow our mission work at /missions.',
    },
    {
      title: 'Name note',
      body: 'HeliosX Loupes (heliosxvision.com) is not related to the UK healthtech company also called HeliosX.',
    },
  ],
}

export const missionsPage: TrustPage = {
  path: '/missions',
  kicker: 'Missions',
  title: 'Elite optics where they matter most',
  metaTitle: 'HeliosX Surgical Missions | South America & Asia',
  description: 'HeliosX sponsors surgeons on medical mission trips across South America and Asia, equipping operating rooms that treat children born with congenital conditions.',
  intro: claims.missions,
  sections: [
    {
      title: 'Why we sponsor surgeons',
      body: 'Skill thrives where access exists. On a mission trip, a surgeon may operate on more children in a week than some hospitals see in a month, often in rooms without an operating microscope. The right loupes on the right surgeon change what is possible in those cases, and we make sure they are there.',
    },
    {
      title: 'Where we work',
      body: 'For years HeliosX has sponsored surgeons travelling to communities across South America and Asia, where mission teams correct congenital conditions in children who would otherwise wait years for surgery, or never receive it.',
    },
    {
      title: 'The same mission at home',
      body: `${claims.mission} The surgeons we sponsor abroad and the residents we equip at home share one principle: no clinician should be gatekept from the tools of their craft.`,
      bullets: [
        'Loupes for plastic and reconstructive surgery: /education/best-loupes-for-plastic-surgery.',
        'Loupes for maxillofacial surgery: /maxillofacial-surgery-loupes.',
        'Loupes for pediatric surgery: /pediatric-surgery-loupes.',
      ],
    },
    {
      title: 'Surgeons and mission teams',
      body: 'Planning a mission and need optics for your team? Email us and a HeliosX specialist will help you equip it.',
    },
  ],
}

export const institutionsPage: TrustPage = {
  path: '/hospitals-and-universities',
  kicker: 'Institutions',
  title: 'Loupes for teaching hospitals, universities and clinics',
  metaTitle: 'Loupes for Hospitals & Universities | HeliosX',
  description: 'HeliosX equips private clinics, teaching hospitals, universities and training programs worldwide with custom-tailored surgical and dental loupes.',
  intro: `${claims.institutions} We equip residency classes, dental and medical schools, hygiene programs and private clinics with custom-tailored loupes, fitted by specialists who have advised clinicians in more than 110 countries.`,
  sections: [
    {
      title: 'Residency and training programs',
      body: `Every resident fitted to their own pupillary and working distance, with the magnification your program teaches. Verified residents, fellows and students receive ${TRAINEE_PERCENT_OFF}% off.`,
      bullets: ['Galilean loupes for first-year training, 2.5x to 3.5x.', 'Prismatic and ergonomic prismatic loupes for senior residents and fellows, up to 8.5x.', 'Lights and headlights for every loupe.'],
    },
    {
      title: 'Dental, hygiene and medical schools',
      body: 'Students choose their first loupes at the start of clinical training. We make that choice simple: a specialist recommendation by year and discipline, custom fitting, and published prices that fit a student budget.',
    },
    {
      title: 'Private clinics and group practices',
      body: 'Equip a whole team, each clinician fitted individually, with one point of contact for orders, warranty and service.',
    },
    {
      title: 'Work with HeliosX',
      body: `Tell us your institution, the number of clinicians and their specialties, and a HeliosX specialist will build a plan for your team. Email ${supportEmail}.`,
    },
  ],
}

export const contactPage: TrustPage = {
  path: '/contact',
  kicker: 'Support',
  title: 'Contact HeliosX Loupes',
  metaTitle: 'Contact HeliosX Loupes | Email Support',
  description: `Email HeliosX Loupes at ${supportEmail}. We usually answer within one business day.`,
  intro: `The fastest way to reach us is email: ${supportEmail}. A real person on the HeliosX team reads every message, and we usually answer within one business day.`,
  sections: [
    {
      title: 'What to include',
      body: 'A little detail lets us answer in one reply instead of three.',
      bullets: [
        'Orders and shipping: your order number and the email you used at checkout.',
        'Choosing a model: your specialty or role, whether you mostly sit or stand, and the magnification you are considering.',
        'Fit and measurements: your pupillary distance and working distance, or the step where you got stuck.',
        'Warranty or repair: your order number, a description of the issue and a photo if you can.',
      ],
    },
    {
      title: 'Trainee pricing',
      body: `Residents, fellows and students get ${TRAINEE_PERCENT_OFF}% off. Email us from your training-program address, or attach proof of your training status, and we will send a discount code to use at checkout.`,
    },
    {
      title: 'Before you write',
      body: 'Many answers are already on the site: the measuring guide explains pupillary and working distance, and the shipping, returns and warranty pages cover delivery times, the 30-day return window and the limited lifetime warranty.',
    },
  ],
}
