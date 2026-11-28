import type { ContentFaq, ContentSection, SeoLandingPage } from './seo-content'
import { LIGHT_BUNDLE_PERCENT_OFF, PRESCRIPTION_PRICE } from './pricing'

// Nov 28 2026: educational guide for "ttl loupes", "flip up loupes",
// "through the lens loupes" and "ttl vs flip up loupes" (AnswerThePublic,
// US, Nov 28: through the lens dental loupes 170, surgical loupes ttl 70,
// dental loupes ttl 70, flip up surgical loupes 40, plus question variants).
// Same buyer format as the apples pages: answer, why, chart that jumps to
// entries, side-by-side table, quick picks, one entry per type, tips, FAQ.
//
// One search per page: nothing else on the site has TTL or flip-up in its
// title or H1. /best-surgical-loupe-brands picked up a few "flip-up loupes"
// and "ttl loupes" impressions by accident (GSC, 90 days to Nov 13); it is
// left untouched. No "best" (hubs), "prismatic" (Galilean vs prismatic guide)
// or "price" (price pages) in the title.
//
// Educational on purpose: it explains both mounts and sends readers to a
// fitted HeliosX pair without saying which mount each model uses.
// Study: Wilson, Johnson, Seiger, J Dent Hyg 2021;95(3):59-64 (read Nov 28).

const usd = (value: number) => `$${value.toLocaleString('en-US')}`
const section = (title: string, body: string, bullets: string[] = [], sourceHref?: string, sourceLabel?: string): ContentSection => ({
  title,
  body,
  bullets,
  ...(sourceHref ? { sourceHref, sourceLabel } : {}),
})
const faq = (question: string, answer: string): ContentFaq => ({ question, answer })
const DATE = '2026-11-28'
const JDH_STUDY = 'https://jdh.adha.org/content/95/3/59'
const JDH_LABEL =
  'Wilson C, Johnson T, Seiger C. Dental Magnification Loupes and Head Tilt Angles among Dental Hygiene Students and Faculty: A comparative study. Journal of Dental Hygiene, 2021;95(3):59-64'

export const ttlFlipUpPage: SeoLandingPage = {
  slug: 'ttl-vs-flip-up-loupes',
  title: 'TTL vs flip-up loupes',
  metaTitle: 'TTL vs Flip-Up Loupes: Field of View, Angle, Weight & Fit | HeliosX',
  description:
    'Through-the-lens or flip-up? How the two loupe mounts differ in field of view, declination angle, weight, prescriptions and lights, and which one suits your work.',
  heroKicker: 'Loupe mounts explained',
  primaryKeyword: 'ttl vs flip up loupes',
  relatedKeywords: [
    'ttl loupes',
    'through the lens loupes',
    'flip up loupes',
    'flip up dental loupes',
    'flip up surgical loupes',
    'ttl dental loupes',
    'surgical loupes ttl',
  ],
  audience: 'Dentists, hygienists, surgeons and students choosing how their loupes are mounted',
  intro:
    'Every loupe is a pair of small telescopes on a frame. How those telescopes are attached decides more of your day than most buyers expect: how wide you see, how far you bend your neck, what the pair weighs on your nose, and what happens when your prescription changes. There are two main ways to mount them. Here is how each one works and who it suits.',
  answer:
    'TTL (through-the-lens) loupes have the telescopes set into the frame lenses, built to your measured eye spacing, working distance and angle. They sit closer to your eyes, so they give a wider field of view and feel lighter. Flip-up loupes hang the telescopes on a hinge in front of the frame. You can flip them out of the way and usually adjust them, at the cost of more weight and a narrower view. Choose TTL for a fitted all-day pair; choose flip-up if you share loupes, change prescriptions often, or look up from the field a lot.',
  why: {
    title: 'Why the mount matters as much as the magnification',
    body: [
      'The telescopes only work when they line up with your pupils and point down at the angle your eyes naturally fall to the field. A TTL pair is built that way once, to your measurements. A flip-up pair gets there through adjustment: you set the spacing and angle yourself, and you can change them later.',
      'That angle, the declination angle, is what keeps your head up. In a 2021 study of 29 dental hygiene students and faculty scaling on a manikin, front-mounted loupes adjusted to a steeper angle gave about 4–6 degrees less neck flexion than 2.5x TTL loupes. The lesson is not that one mount always wins. It is that the angle has to be right for you, however the loupes are mounted.',
    ],
  },
  tierChart: {
    title: 'TTL or flip-up: the trade-off at a glance',
    lead: 'From fixed and fitted to adjustable. Tap a type to jump to it.',
    scale: ['Fitted to you', 'Adjustable by you'],
    tiers: [
      { label: 'TTL', note: 'Telescopes set in the lens: widest field, lightest feel, built once to your measurements', picks: [{ label: 'Through-the-lens', href: '#ttl', detail: 'one user' }] },
      { label: 'Flip-up', note: 'Telescopes on a hinge: flip away, adjust spacing, swap frames', picks: [{ label: 'Flip-up', href: '#flip-up', detail: 'adjustable' }] },
      { label: 'Adjustable-angle flip-up', note: 'A flip-up whose hinge also moves up and down to steepen the angle', picks: [{ label: 'Adjustable angle', href: '#adjustable-angle', detail: 'steeper angle' }] },
    ],
  },
  specTable: {
    title: 'TTL vs flip-up loupes compared',
    lead: 'The same optics behave differently depending on how they are mounted.',
    columns: ['Feature', 'TTL (through-the-lens)', 'Flip-up'],
    rows: [
      ['How they mount', 'Set into holes in the frame lenses', 'On a hinge in front of the frame'],
      ['Field of view', 'Wider: the eyepiece sits close to your eye', 'Narrower: the eyepiece sits further out'],
      ['Weight and balance', 'Lighter feel, weight close to the face', 'Heavier, weight sits forward on the nose'],
      ['Declination angle', 'Set when the pair is built; limited by the lower edge of the lens', 'Often adjustable at the hinge'],
      ['Eye spacing (PD)', 'Built to your measured PD', 'Usually adjustable'],
      ['Looking up from the field', 'Look over or under the barrels', 'Flip the barrels up'],
      ['Prescription', 'Built into the carrier lenses', 'In the carrier lenses, which can be swapped more easily'],
      ['Sharing', 'One user', 'Can be readjusted for another user'],
      ['Cleaning', 'Fewer joints, simple to wipe down', 'More joints and parts to clean and keep tight'],
    ],
    note: 'Field of view and weight compared at the same magnification and optics. Exact figures vary by maker and model.',
  },
  quickPicks: {
    title: 'Which mount fits how you work?',
    rows: [
      { task: 'Same chair or table, long days, one user', picks: [{ label: 'TTL', href: '#ttl' }] },
      { task: 'You wear glasses and your prescription is stable', picks: [{ label: 'TTL with prescription lenses', href: '/prescription-loupes' }] },
      { task: 'You look up at patients, monitors or charts all day', picks: [{ label: 'Flip-up', href: '#flip-up' }] },
      { task: 'Neck strain is the main problem', picks: [{ label: 'Adjustable angle', href: '#adjustable-angle' }, { label: 'Ergonomic loupes compared', href: '/ergonomic-loupes' }] },
      { task: 'Still choosing magnification', picks: [{ label: 'Magnification guide', href: '/education/loupe-magnification-guide' }] },
    ],
  },
  items: {
    title: 'The loupe mounts, one by one',
    lead: 'Same shape for each: how it works, the honest trade-off, and who it suits.',
    entries: [
      {
        id: 'ttl',
        name: 'TTL (through-the-lens) loupes',
        tag: 'Telescopes set into the frame lenses',
        body: [
          'The telescopes are bonded into the carrier lenses at your measured eye spacing, working distance and angle. Because the eyepiece sits close to your eye, you see a wider field at the same magnification, and the weight stays close to your face, so the pair feels lighter over a long day. Nothing to adjust before a case.',
          'The trade-off: the fit is fixed. If the angle or spacing is wrong, the pair goes back to be rebuilt; it cannot be shared or passed on; and the lower edge of the lens limits how steeply the telescopes can point down.',
        ],
        bestFor: ['Long clinical days', 'One user', 'Widest field of view', 'Stable prescription'],
        cta: { text: 'Measure your fit', label: 'Measurement guide', href: '/measurements' },
      },
      {
        id: 'flip-up',
        name: 'Flip-up loupes',
        tag: 'Telescopes on a hinge in front of the frame',
        body: [
          'The telescopes hang from a hinged mount on the bridge of the frame. Flip them up to talk to a patient, read a monitor or walk the room; flip them down to work. Most flip-up mounts let you set the eye spacing and often the angle yourself, and the frame lenses can be changed without rebuilding the optics.',
          'The trade-off: the eyepieces sit further from your eyes, so the field is narrower and the weight sits forward on your nose. The hinge is one more joint to keep tight and clean.',
        ],
        bestFor: ['Looking up often', 'Changing prescriptions', 'Shared or program loupes', 'Adjusting the fit yourself'],
        cta: { text: 'Check your eye spacing', label: 'How to measure PD', href: '/education/how-to-measure-pupillary-distance' },
      },
      {
        id: 'adjustable-angle',
        name: 'Adjustable-angle flip-up loupes',
        tag: 'Flip-up with a hinge that also moves up and down',
        body: [
          'A flip-up mount that also slides or tilts vertically, so you can point the telescopes further down than a lens edge allows. In the 2021 hygiene study, this design, set to a steeper angle, gave about 6 degrees less neck flexion on the lower arch and about 4 degrees less on the upper arch than 2.5x TTL loupes.',
          'The trade-off: the most moving parts, and the same narrower field and forward weight as other flip-ups. The angle only helps if it is set correctly for your posture. That study had 29 participants working on a manikin, and the adjustable loupes were supplied by their maker.',
        ],
        bestFor: ['Neck strain', 'Steeper viewing angle', 'Hygiene and seated work'],
        cta: { text: 'Compare ergonomic designs', label: 'Ergonomic loupes', href: '/ergonomic-loupes' },
      },
    ],
  },
  tips: {
    title: 'How to choose between TTL and flip-up: 5 tips',
    items: [
      { title: 'Measure in your working posture', body: 'Working distance and angle come from how you actually sit or stand at the field. A TTL pair is built from these numbers, and a flip-up is set to them. Either way, measure in clinic, not in a hallway.' },
      { title: 'Ask for the declination angle', body: 'For TTL, ask what angle the pair is built to. For flip-up, ask how far the hinge lets you steepen it. The angle decides how far your head tilts.' },
      { title: 'Compare at the same magnification', body: 'Field of view and weight change with magnification as well as mount. Compare a TTL and a flip-up at the same power, or the comparison tells you nothing.' },
      { title: 'Decide on the light first', body: 'Lights attach to TTL and flip-up frames differently. Choose the light before the loupes are built so the mount fits the frame.' },
      { title: 'Get the fit terms in writing', body: 'Ask what happens if the fit is off: whether the pair is corrected, rebuilt or returned, and how long you have to ask.' },
    ],
  },
  proofPoints: [
    'Every HeliosX pair is built to your measured eye spacing and working distance',
    `Prescription lenses on any model: ${usd(PRESCRIPTION_PRICE)}`,
    `Every HeliosX light fits every HeliosX frame; ${LIGHT_BUNDLE_PERCENT_OFF}% off a light ordered with loupes`,
  ],
  recommendedProducts: ['Galileo', 'Kepler', 'Medusa'],
  sections: [
    section(
      'What does TTL mean on loupes?',
      'TTL stands for through-the-lens. The telescopes go through holes cut in the frame lenses, so you look through them as part of your glasses. It is the mount most dentists and surgeons picture when they think of custom loupes.',
      [
        'Also called fixed, custom or built-in loupes.',
        'Built to three measurements: eye spacing (PD), working distance and declination angle.',
      ],
    ),
    section(
      'What are flip-up loupes?',
      'Flip-up loupes, also called front-lens-mounted loupes, carry the telescopes on a hinged mount clipped or screwed to the bridge of the frame. The hinge lets you swing them up and out of your line of sight, and the mount usually lets you set the spacing between the barrels.',
      ['Also called front-mounted or hinged loupes.', 'Some flip-ups fix the angle; adjustable-angle versions let you steepen it.'],
    ),
    section(
      '5 terms to know before you choose',
      'Every maker quotes these, whichever mount you pick.',
      [
        'Working distance: from your eyes to the field in your working posture. How to measure: /education/working-distance-for-loupes.',
        'Declination angle: how far the telescopes point down. A steeper angle means less neck bend.',
        'Field of view: how much of the field you see at once. Wider with TTL, and wider at lower magnification.',
        'Depth of field: how far you can move before the image blurs.',
        'Interpupillary distance (PD): the distance between your pupils. How to measure: /education/how-to-measure-pupillary-distance.',
      ],
    ),
    section(
      'What the research says about mount and neck posture',
      'Direct comparisons are few. The clearest is a 2021 crossover study in the Journal of Dental Hygiene: 20 dental hygiene students and 9 faculty scaled anterior teeth on a manikin wearing 2.5x TTL loupes and vertically adjustable front-mounted loupes. With the adjustable loupes, average neck flexion was 49.2 degrees against 55.4 degrees on the lower arch, and 41.7 against 45.8 on the upper arch. The authors recommend a declination angle steep enough, about 40–50 degrees, to keep forward head posture to a minimum.',
      [
        'Small sample, short simulated task, and the adjustable loupes were supplied by their maker.',
        'It compares one TTL pair with one adjustable design. It does not show that every flip-up beats every TTL pair.',
        'What it does show: the declination angle, set for you, changes how far your head tilts.',
      ],
      JDH_STUDY,
      JDH_LABEL,
    ),
    section(
      'TTL and flip-up loupes with prescription lenses',
      `Both mounts can carry your prescription in the frame lenses. With TTL, the prescription is built into the lenses the telescopes pass through, so the whole pair is made around your eyes. With flip-up, the telescopes sit in front of the lenses, so a new prescription can mean new lenses rather than new optics. HeliosX builds prescription lenses into any pair for ${usd(PRESCRIPTION_PRICE)}.`,
      ['How prescription loupes are made and ordered: /prescription-loupes.'],
    ),
    section(
      'Adding a light to TTL or flip-up loupes',
      'A loupe light clips or bolts to the frame or the bridge, and the two mounts leave different room for it. A flip-up mount already occupies the bridge, so the light has to share it; a TTL frame leaves the bridge free. Decide on the light before the loupes are built.',
      [`Loupes and lights together: /dental-loupes-with-light (${LIGHT_BUNDLE_PERCENT_OFF}% off a light ordered with loupes).`, 'Lights compared: /product/lights.'],
    ),
    section(
      'Related guides',
      'Each of these covers its own question in depth.',
      [
        'Galilean vs prismatic optics: /education/galilean-vs-prismatic-loupes.',
        'Ergonomic loupes compared: /ergonomic-loupes.',
        'Magnification by task: /education/loupe-magnification-guide.',
        'Surgical loupes brands compared: /best-surgical-loupe-brands.',
        'Dental loupes brands compared: /best-dental-loupe-brands.',
      ],
    ),
  ],
  faqs: [
    faq('What is the difference between TTL and flip-up loupes?', 'TTL loupes have the telescopes set into the frame lenses, built to your measurements, which gives a wider field and a lighter feel. Flip-up loupes mount the telescopes on a hinge in front of the frame, so you can flip them away and adjust them, but they weigh more on the nose and show a narrower field.'),
    faq('What does TTL stand for in loupes?', 'Through-the-lens. The telescopes pass through the frame lenses, so they sit close to your eyes and are fixed at your measured eye spacing, working distance and angle.'),
    faq('Are TTL loupes better than flip-up loupes?', 'For one person working at a steady distance all day, TTL usually is: wider view, lighter feel, nothing to adjust. Flip-up is better if you look up often, share the loupes, change prescriptions or want to set the angle yourself.'),
    faq('Do flip-up loupes have a smaller field of view?', 'Yes, at the same magnification. The eyepieces sit further from your eyes than on a TTL pair, and the further the eyepiece is from the eye, the smaller the field you see through it.'),
    faq('Are flip-up loupes heavier than TTL loupes?', 'They usually feel heavier. The hinge and mount add parts, and the telescopes sit further forward, so more weight rests on the nose pads.'),
    faq('Can you adjust TTL loupes?', 'Not after they are built. Eye spacing, working distance and angle are set when the telescopes go into the lenses. If the fit is wrong, the pair is corrected or rebuilt, which is why measuring in your real working posture matters.'),
    faq('Can I wear TTL or flip-up loupes with glasses?', `Rather than wearing them over glasses, put your prescription in the loupes. Both mounts can carry it in the frame lenses. HeliosX adds prescription lenses to any pair for ${usd(PRESCRIPTION_PRICE)}: /prescription-loupes.`),
    faq('Which is better for dental students, TTL or flip-up?', 'Students who will keep the same loupes into practice often choose a fitted TTL pair for the wider view. Flip-up suits students whose posture, prescription or program requirements may still change. Check what your program asks for before you order.'),
    faq('Which mount is better for neck pain?', 'The angle matters more than the mount. In one 2021 study, adjustable front-mounted loupes set to a steeper angle gave about 4–6 degrees less neck flexion than 2.5x TTL loupes. Loupes do not treat neck pain; persistent pain needs a clinical assessment. See /ergonomic-loupes.'),
  ],
  datePublished: DATE,
  dateModified: DATE,
}
