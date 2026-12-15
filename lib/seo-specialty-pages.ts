import type { ContentFaq, ContentSection, EducationGuide, SeoLandingPage } from './seo-content'
import { HEADLIGHTS, LIGHT_WARRANTY_YEARS, LIGHTS, lightFrom } from './lights'
import { magnificationPriceByProduct, PRESCRIPTION_PRICE, TRAINEE_PERCENT_OFF } from './pricing'
import { surgicalTier1 } from './specialties/surgical-tier1'
import { surgicalTier2 } from './specialties/surgical-tier2'
import { surgicalTier3 } from './specialties/surgical-tier3'
import { dentalTier1 } from './specialties/dental-tier1'
import { dentalVetTier2 } from './specialties/dental-vet-tier2'

// Full specialty rewrites in the HeliosX authority voice (SEO-THESIS.md):
// each page owns one claim for its search, states it in the first sentence,
// proves it in the specialty's own terms, and names the model that specialty
// favors. Company facts come from lib/brand-claims.ts (owner, 2026-10-30).
// Clinical limits stay accurate: loupes never replace a microscope where one
// is indicated, and nothing here claims a health outcome.

const usd = (value: number) => `$${value.toLocaleString('en-US')}`
const from = (model: string) => usd(Math.min(...Object.values(magnificationPriceByProduct[model])))
const priceRange = (model: string) => {
  const prices = Object.values(magnificationPriceByProduct[model])
  return `${usd(Math.min(...prices))} - ${usd(Math.max(...prices))}`
}
const section = (title: string, body: string, bullets: string[] = [], sourceHref?: string, sourceLabel?: string): ContentSection => ({
  title,
  body,
  bullets,
  ...(sourceHref ? { sourceHref, sourceLabel } : {}),
})
const faq = (question: string, answer: string): ContentFaq => ({ question, answer })
const priceTop = usd(Math.max(...Object.values(magnificationPriceByProduct).flatMap((p) => Object.values(p))))
const brightestHead = HEADLIGHTS.reduce((a, b) => (a.lux >= b.lux ? a : b))
const sirius = LIGHTS.find((l) => l.slug === 'sirius')!

type Rewrite = Partial<SeoLandingPage> & { dateModified: string }

const rewrites: Record<string, Rewrite> = {
  'neurosurgery-loupes': {
    title: "Best Neurosurgery Loupes: A Surgeon's Complete Guide for 2027",
    metaTitle: "Best Neurosurgery Loupes: A Surgeon's Complete Guide for 2027",
    description: `Neurosurgeon guide to 3.0x, 3.5x and 4.0x loupes: field width, depth of field, sitting vs standing working distance, OR lighting, PubMed data and pricing.`,
    heroKicker: 'Neurosurgery loupes',
    compact: true,
    authorityAudience: 'neurosurgeons',
    answer: `Most neurosurgeons and neurosurgery residents choose 3.5x or 4.0x prismatic loupes for spine decompression, cranial exposure, shunts and peripheral nerve work, then roll in the operating microscope for deep intracranial and microvascular dissection. No clinical study we reviewed proves one single magnification power is best: stepping from 3.5x Galilean to 4.0x prismatic sharpens nerve-root and dural detail while narrowing field width from 110-130 mm to 60-80 mm and depth of field from 200 mm to 80-110 mm. HeliosX builds custom neurosurgical optics at published direct prices, including Kepler prismatic from ${from('kepler')}, Apollo ergonomic prismatic from ${from('apollo')}, and Medusa (3.0x to 8.5x with 300-600 mm adjustable working distance for sitting and standing) from ${from('medusa')}, with ${TRAINEE_PERCENT_OFF}% off for verified residents, worldwide duty-paid shipping and a limited lifetime warranty.`,
    intro: 'Neurosurgery tests surgical loupes in ways few other specialties do. One week can include a trauma craniotomy standing at high table height, a seated anterior cervical discectomy, a four-hour posterior lumbar decompression and a peripheral nerve repair. Picking the wrong optical design, working distance or battery setup shows up fast in neck fatigue, blurred depth or mid-case lighting failures.',
    why: {
      title: 'Two mistakes neurosurgery buyers make most often',
      body: [
        'The first mistake is treating all 3.5x loupes as equal. A 3.5x Galilean loupe uses two lenses per barrel; it stays light (35 to 50 g) with a 200 mm depth of field, yet softens at the perimeter as magnification climbs. A 3.5x or 4.0x Keplerian (prismatic) loupe folds light through internal prisms to hold crisp edge-to-edge resolution in a deep lumbar or cranial corridor, at the cost of extra barrel weight and a tighter focus window.',
        'The second mistake is measuring working distance in one posture when you operate in two. Standing for a craniotomy often puts your eyes 480 to 540 mm from the field, while sitting for an ACDF or lumbar microdiscectomy drops that distance to 380 to 440 mm. Fixed-distance loupes force you to slump or crane your neck on whichever posture you did not measure for.',
      ],
    },
    specTable: {
      title: 'HeliosX neurosurgery loupes: optical specs and published prices',
      lead: `Every pair is built to your pupillary and working distance after checkout. Prices are in USD and include frame, worldwide duty-paid shipping and a limited lifetime warranty. Prescription lenses add ${usd(PRESCRIPTION_PRICE)}; verified residents and fellows receive ${TRAINEE_PERCENT_OFF}% off.`,
      columns: ['Model', 'Optics', 'Magnification', 'Field of view', 'Depth of field', 'Weight', 'Working distance', 'Price'],
      rows: [
        ['HeliosX Galileo', 'Galilean', '2.5x - 3.5x', '110 - 170 mm', '200 mm', '35 - 37 g', '300 - 580 mm (fixed)', priceRange('galileo')],
        ['HeliosX Kepler', 'Conventional prismatic', '4.0x - 6.0x', '50 - 75 mm', '80 mm', '68 - 85 g', '280 - 600 mm (fixed)', priceRange('kepler')],
        ['HeliosX Apollo', 'Ergonomic prismatic', '3.0x - 6.0x', '50 - 105 mm', 'By magnification', '55 - 58.2 g', '420, 450, 500 or 550 mm', priceRange('apollo')],
        ['HeliosX Medusa', 'Ergonomic prismatic', '3.0x - 8.5x', '50 - 80 mm', '40 - 110 mm', '56 - 65 g', '300 - 600 mm (adjustable)', priceRange('medusa')],
        ['Rep-sold prismatic brands (typical quote)', 'Prismatic / Ergo', '3.5x - 6.0x', '55 - 90 mm', '60 - 100 mm', '55 - 90 g', 'Fixed per pair', '$2,800 - $4,800'],
      ],
      note: 'Optical specs match each model product sheet. Medusa 3.0x and 4.0x provide an 80 mm field and 110 mm depth of field at 56 g; 5.0x and 6.0x provide 75 mm field and 70 mm depth at 58 g; 8.0x and 8.5x provide 50 mm field and 40 mm depth at 65 g.',
    },
    quickPicks: {
      title: 'Match your case mix to a setup',
      rows: [
        {
          task: 'PGY-1 or PGY-2 starting trauma, shunts and openings on a stipend',
          picks: [
            { label: 'Galileo 3.5x', href: '/product/galileo' },
            { label: 'Kepler 4.0x', href: '/product/kepler' },
          ],
        },
        {
          task: 'Spine + cranial mix (alternating seated ACDF and standing openings)',
          picks: [
            { label: 'Medusa 4.0x', href: '/product/medusa' },
            { label: 'Rigel 10-hr light', href: '/product/lights' },
          ],
        },
        {
          task: 'Dedicated seated spine or steady table height, neck-first priority',
          picks: [{ label: 'Apollo 4.0x', href: '/product/apollo' }],
        },
        {
          task: 'Peripheral nerve, brachial plexus or fine pre-microscope dissection',
          picks: [
            { label: 'Kepler 5.0x', href: '/product/kepler' },
            { label: 'Medusa 5.0x - 6.0x', href: '/product/medusa' },
          ],
        },
        {
          task: 'Already own loupes and need deep-corridor illumination without a hip pack',
          picks: [{ label: 'Canopus XL / Arcturus headlight', href: '/product/lights' }],
        },
      ],
    },
    tips: {
      title: 'Six checks before you order neurosurgery loupes',
      items: [
        {
          title: 'Ask your attendings and chief residents first',
          body: 'Residency culture shapes loupe habits. Some services run 3.5x across the board and bring the microscope in early; others expect 4.0x or 4.5x for laminectomies and dural closures. Knowing your program baseline stops you from buying twice.',
        },
        {
          title: 'Do not confuse 3.5x Galilean with 3.5x prismatic',
          body: 'Galilean barrels are light and forgiving for junior call, yet prismatic glass delivers flatter edge clarity down narrow spinal retractors. If you plan to keep one pair from PGY-2 into attending practice, start in prismatic optics.',
        },
        {
          title: 'Measure in the posture that gives you the most OR hours',
          body: 'Measure from eye to surgical target with a tape measure while wearing your normal OR shoes at real table height, head neutral. A 50 mm error that barely registers at 3.0x will throw 4.0x or 5.0x out of focus.',
        },
        {
          title: 'Plan your light battery for scrubbed-in sterility',
          body: 'Once you are gowned and gloved in a four-hour craniotomy, you cannot reach up to swap a dead wireless battery on your frame without breaking scrub or asking a circulator to touch your head. A corded 10-hour belt pack under your gown avoids mid-case swaps.',
        },
        {
          title: 'Decide on built-in Rx vs contacts before ordering',
          body: `Operating room air dries out contact lenses on 10-hour cases and overnight call. Built-in prescription carrier lenses (${usd(PRESCRIPTION_PRICE)} at HeliosX) sharpen astigmatism, though non-prescription pairs carry a 30-day return window if you want to verify optics while wearing contacts first.`,
        },
        {
          title: 'Know when you want a rep vs published online pricing',
          body: 'If you want an in-hospital demo tray with multiple frame bridges tested on your nose before buying, choose a rep-fitted brand. If you already know your magnification and want published pricing without a $3,500 to $5,500 rep quote, direct online ordering saves thousands.',
        },
      ],
    },
    procedureRows: [
      { procedure: 'Trauma craniotomy, burr holes, EVD and VP shunts', magnification: '2.5x - 3.5x', distance: '450 - 550 mm, standing', pick: '/product/galileo at 3.0x - 3.5x' },
      { procedure: 'Posterior lumbar laminectomy and decompression', magnification: '3.5x - 4.0x', distance: '420 - 500 mm', pick: '/product/apollo at 4.0x or /product/kepler at 4.0x with Rigel' },
      { procedure: 'ACDF, cervical foraminotomy and lumbar microdiscectomy', magnification: '3.5x - 4.5x', distance: '380 - 460 mm, seated or standing', pick: '/product/apollo at 4.0x (microscope where indicated)' },
      { procedure: 'Mixed seated spine and standing cranial cases', magnification: '3.0x - 5.0x', distance: '300 - 600 mm, adjustable', pick: '/product/medusa at 4.0x' },
      { procedure: 'Peripheral nerve repair and brachial plexus', magnification: '4.0x - 6.0x', distance: '350 - 450 mm', pick: '/product/kepler at 5.0x or /product/medusa at 5.0x - 6.0x' },
      { procedure: 'Deep intracranial, aneurysm and skull-base microdissection', magnification: 'Microscope (6x - 40x)', distance: 'Fixed optical axis', pick: 'Loupes for opening and closure; remove for microscope' },
    ],
    competitorName: 'Rep-sold neurosurgery brands (ZEISS, DFV, Orascoptic, SurgiTel)',
    comparisonRows: [
      {
        feature: 'Published prismatic pricing',
        heliosx: `${priceRange('kepler')} (Kepler); ${priceRange('medusa')} (Medusa / Apollo)`,
        other: 'Quote only; typically $2,800 - $4,800+ for loupes alone, $3,500 - $5,800+ with light',
      },
      {
        feature: 'Sitting + standing working distance',
        heliosx: 'Medusa adjusts 300 - 600 mm on one pair',
        other: 'Fixed to one measured working distance per pair',
      },
      {
        feature: 'Headband vs frame mounting',
        heliosx: 'Lightweight TTL frames (35 - 65 g ergonomic; 68 - 85 g Kepler)',
        other: 'ZEISS EyeMag Pro S offers a headband option that shifts weight off the nose',
      },
      {
        feature: 'Fitting and demo process',
        heliosx: 'Online only; post-checkout email link reviewed by specialists, no hospital visits',
        other: 'Local rep visits your hospital or conference with demo frames',
      },
      {
        feature: 'Coaxial OR lighting',
        heliosx: `Corded 50k - 150k lux (4 - 10 hr packs) from ${usd(lightFrom('polaris'))}; band headlights $495 - $835`,
        other: 'Brand-matched wired or wireless headlights typically $900 - $1,800+',
      },
      {
        feature: 'Trainee discount',
        heliosx: `${TRAINEE_PERCENT_OFF}% off published prices for verified residents and fellows`,
        other: 'School or residency discounts vary by rep and institution',
      },
      {
        feature: 'Warranty and returns',
        heliosx: 'Limited lifetime warranty on loupes; 30-day free returns on non-Rx pairs',
        other: 'Brand-dependent warranties (often 1 - 5 yrs on lights, lifetime on select TTL frames)',
      },
    ],
    proofPoints: [
      'Optical specs published by magnification: field width, depth and weight.',
      `Prismatic and ergonomic models from ${from('kepler')}, ${TRAINEE_PERCENT_OFF}% off for residents.`,
      'Custom-built to your posture, worldwide duty-paid shipping, lifetime warranty.',
    ],
    sections: [
      section(
        '3.0x vs 3.5x vs 4.0x vs 4.5x: how magnification changes your field',
        'Ask ten neurosurgeons what magnification to buy and you will hear two camps: the 3.5x camp and the 4.0x/4.5x camp. Neither camp is wrong, and no clinical study we reviewed establishes one single power as superior for neurosurgical outcomes. What changes as you step up is basic optical geometry. Buy the lowest power that cleanly resolves the finest structure you handle without the microscope: if you operate mostly cranial cases where the microscope rolls in right after bone removal, 3.0x or 3.5x handles opening and closing effortlessly; if half your schedule is spine without a microscope, 4.0x prismatic pays off every day.',
        [
          '3.0x to 3.5x: Keeps a wide anatomical window (110 to 150 mm on Galileo Galilean; 80 mm on Medusa 3.0x ergonomic prismatic) and a forgiving depth of field for trauma openings, shunts and multi-level exposures.',
          '4.0x prismatic: Common transition point for spine and cranial attendings resolving ligamentum flavum edges, nerve-root sleeves and dural sutures. On Kepler 4.0x, field width tightens to 60 to 75 mm with an 80 mm depth of field (80 mm field and 110 mm depth on Medusa 4.0x).',
          '4.5x to 6.0x: Favored for peripheral nerve repair and extensive loupe spine work. Beyond roughly 4.5x, shallow depth of field punishes minor head sway, which is why most neurosurgeons transition to the operating microscope rather than pushing loupes to extreme power.',
        ],
      ),
      section(
        'Standing cranial vs seated spine: the working distance trap',
        'Working distance is the number that makes or breaks prismatic loupes, yet it is the spec buyers think about least. In neurosurgery, posture changes by case type. Standing at a high bed for a frontotemporal craniotomy or posterior thoracic fusion puts your eyes roughly 480 to 550 mm from the wound. Sitting on a stool for an anterior cervical discectomy or single-level lumbar decompression pulls your eyes closer to 380 to 450 mm. With standard fixed-distance loupes, measuring for one posture forces you to lean back or hunch forward in the other. At 4.0x to 5.0x prismatic, where depth of field shrinks to 70 to 110 mm, a 60 mm distance mismatch puts the field straight out of focus.',
        [
          'Measure working distance in your real OR shoes and table height: /education/working-distance-for-loupes.',
          'For one consistent table height, Apollo fixes working distance at 420, 450, 500 or 550 mm: /product/apollo.',
          'For mixed seated spine and standing cranial schedules, Medusa adjusts working distance from 300 to 600 mm on one pair: /product/medusa.',
        ],
      ),
      section(
        'Loupes vs the operating microscope (and the mid-case handoff)',
        'Surgical loupes and the operating microscope do different jobs. Loupes win on setup speed, head mobility and wide context during skin-to-bone opening, shunt tunneling, instrumentation, peripheral nerve dissection and closure. The microscope remains essential for deep intracranial corridors, aneurysm clipping, tumor-vessel interfaces and fine intradural microdissection where 6x to 40x zoom and true coaxial optics prevent blind spots. In the real OR, you do not look through loupes into microscope oculars: a circulator lifts your loupes off when the microscope rolls in, so Rx wearers keep contacts or backup glasses ready.',
        [
          'A StatPearls review of lumbar microdiscectomy (Dowling et al., 2023, PMID 32310444) describes magnifying loupes with a headlight as an accepted technique where a microscope is not used, with the microscope preferred when available.',
          'In a consecutive single-surgeon series of 102 patients undergoing single-level lumbar microdiscectomy and microdecompression (51 loupes vs 51 microscope), Kumar et al. found significantly better functional recovery and earlier return to preprolapse function in the microscope group (p < 0.05), while pain scores, satisfaction and complications also favored the microscope without reaching statistical significance.',
          'Related specialty guides: /loupes-for-microsurgery and /spine-surgery-loupes.',
        ],
        'https://pubmed.ncbi.nlm.nih.gov/22456685/',
        'Kumar SS et al. Magnifying loupes versus microscope for microdiscectomy and microdecompression. J Spinal Disord Tech. 2012;25(8):E235-9. PMID 22456685',
      ),
      section(
        'Neck pain in neurosurgery: what CNS survey data and prismatic trials show',
        'Chronic cervical strain is a documented occupational injury across neurosurgery, hitting senior attendings and spine surgeons alike. In a World Neurosurgery survey of 417 members of the Congress of Neurological Surgeons (mean tenure 21.9 years), Gadjradj et al. found that 73.6% had experienced work-related musculoskeletal disorders, with long procedures and spine surgery cited most often. Among surveyed neurosurgeons, 90.7% called ergonomics underexposed, 11.3% had taken time off work, 14.2% had considered changing careers, and 7.4% underwent surgery for work-related musculoskeletal problems. Deflected ergonomic prismatic loupes directly reduce the forward neck flexion caused by conventional downward barrels.',
        [
          'In a 2024 randomized crossover trial of 19 surgeons performing three simulated surgical tasks (Fan et al., Front Public Health, PMID 38264242), both low-tilt and high-tilt prismatic loupes lowered head forward inclination (p < 0.001), cervical erector spinae and upper trapezius activity (p < 0.05), and perceived neck discomfort (p < 0.01) with no significant change in surgical errors (p = 0.628).',
          'High-tilt prisms slowed completion on two tasks (p < 0.001), and 12 of 19 surgeons preferred low-tilt prismatic loupes. Plan on a 1 to 2 week hand-eye adjustment period when transitioning to deflected optics.',
          'Ergonomic loupes compared: /ergonomic-loupes.',
        ],
        'https://pubmed.ncbi.nlm.nih.gov/31655238/',
        'Gadjradj PS et al. Ergonomics and Related Physical Symptoms Among Neurosurgeons. World Neurosurg. 2020;134:e432-e441. PMID 31655238',
      ),
      section(
        'TTL frames vs headbands vs flip-ups on long cases',
        'Weight on paper only tells half the story. Where the weight sits determines whether your nose bridge aches at hour four. Heavy conventional 4.0x to 5.0x Keplerian barrels pull forward on the nose, which is why headband-mounted systems such as the ZEISS EyeMag Pro S remain common in neurosurgery, trading forehead bulk and heat for nose-bridge relief. Flip-up frames let you swing optics out of the way, yet the hinge adds forward weight, trims field width and can drift if bumped. Through-the-lens (TTL) frames keep oculars closer to the eye for a wider field and lower total mass (35 to 37 g on Galileo; 55 to 65 g on Apollo and Medusa ergonomic prisms; 68 to 85 g on Kepler) when paired with a rear retention strap.',
        [
          'Full mechanics breakdown: /ttl-vs-flip-up-loupes.',
          'Galilean vs prismatic optics: /education/galilean-vs-prismatic-loupes.',
        ],
      ),
      section(
        'Deep-corridor coaxial lighting and scrubbed-in battery reality',
        'Overhead OR lights sit behind and above your shoulders. The moment you lean over a deep lumbar laminectomy, posterior cervical exposure or tubular retractor, your own head casts a shadow into the wound, and higher magnification cuts ambient light further. At 3.5x and above, coaxial LED illumination is mandatory. Two OR details matter most: a crisp 90 to 100 mm spot reaches the floor of a deep canal without glaring off retractors, and scrubbed-in battery runtime beats wireless convenience. Most wireless loupe batteries last 2 to 3 hours per cell, and once gowned and gloved in a five-hour craniotomy or fusion you cannot reach up to swap a frame battery without breaking sterility. Corded 6-hour or 10-hour belt packs clipped under the gown run start to finish without interruption.',
        [
          `Rigel (corded loupe light): 100,000 lux, 95 mm spot at 42 cm, 11 g head weight, 4 to 10 hr battery options, from ${usd(lightFrom('rigel'))} (10% off when bundled with loupes).`,
          `${sirius.name} (corded loupe light): ${sirius.lux.toLocaleString('en-US')} lux with an adjustable spot, 12 g head weight, up to 10 hrs on the extended pack, from ${usd(lightFrom('sirius'))}.`,
          `Band-mounted surgical headlights (Antares, Canopus, Canopus XL, Arcturus): battery on the headband with no hip pack, $495 to $835, ${LIGHT_WARRANTY_YEARS}-year warranty on all HeliosX lights.`,
          'Compare surgical lights and headlights: /surgical-loupes-with-light and /product/lights.',
        ],
      ),
      section(
        'Prescription lenses, contacts and dry OR air',
        `If you wear corrective lenses, decide early between built-in carrier prescriptions and contact lenses. Many residents start in contacts so they can wear non-Rx loupes during openings and step cleanly to the operating microscope without swapping glasses. The catch shows up on long call shifts: cold, dry operating room air dries contacts out by hour six, and toric contacts can rotate slightly and blur fine suture work. Building your prescription into the TTL carrier lens (${usd(PRESCRIPTION_PRICE)} per pair at HeliosX) keeps astigmatism sharp all day. If your Rx is still shifting, check with your optometrist before locking it into custom lenses; non-prescription HeliosX pairs include a 30-day return window, while custom prescription pairs cannot be returned once production begins (defects and fit corrections remain covered).`,
        ['Prescription loupes guide: /education/prescription-loupes-guide.'],
      ),
      section(
        'Residency stipends, legacy brand quotes and buying online without a rep',
        `A 2022 national survey in Cureus (Savla et al., PMID 35765389) examining intraoperative equipment use across neurosurgeons, residency faculty and neurosurgery residents found that resident habits closely mirror attending mentors and recommended access to loupes with headlights early in training. In practice, US neurosurgery residency stipends typically run $1,500 to $3,500 (and some domestic or international programs provide none), while rep-quoted prismatic kits with headlights from ZEISS, Designs for Vision, Orascoptic or SurgiTel commonly reach $3,500 to $5,800. HeliosX sells online only with no hospital rep visits. If you want an in-person rep demo tray at your hospital, pick a rep-based brand. If you want published pricing online, checkout takes card, Affirm or Klarna (${TRAINEE_PERCENT_OFF}% off for verified residents and fellows), we email a private measurement link right after checkout, our specialists review your pupillary and working distance before lenses are set, and orders build and ship worldwide duty-paid in 7 to 14 business days with 30-day free returns on non-Rx pairs.`,
        [
          'Submit measurements online after checkout; no in-person fittings.',
          'Worldwide Delivered Duty Paid (DDP) shipping and limited lifetime loupe warranty included.',
          'Compare legacy surgical loupe brands: /best-surgical-loupe-brands.',
        ],
        'https://pubmed.ncbi.nlm.nih.gov/35765389/',
        'Savla P et al. Changing Frequency of the Use of Intraoperative Equipment Among Neurosurgeons, Neurosurgery Residency Faculty, and Neurosurgery Residents. Cureus. 2022;14(5):e25406. PMID 35765389',
      ),
    ],
    recommendedProducts: ['Medusa', 'Apollo', 'Kepler', 'Galileo'],
    faqs: [
      faq(
        'Should a PGY-1 or PGY-2 neurosurgery resident buy 3.5x or 4.0x loupes?',
        `Check what your attendings and senior residents wear first. No clinical study proves one best magnification power. Choose 3.5x if you want a wider field and easier orientation for trauma craniotomies, shunts and general exposure. Choose 4.0x prismatic if your service handles heavy spine decompression and peripheral nerve volume and you want sharper root and dural detail from day one. Verified residents get ${TRAINEE_PERCENT_OFF}% off HeliosX models.`,
      ),
      faq(
        'Is 3.5x Galilean good enough for neurosurgery, or should I start with prismatic?',
        `Galilean 3.5x (such as HeliosX Galileo at 37 g and $825) is light, wide-field and forgiving for junior call, openings and closures. However, Galilean optics begin softening toward the edges around 3.5x. If you want one pair that carries cleanly through spine decompression and peripheral nerve work into attending practice, 4.0x prismatic (Kepler, Apollo or Medusa) gives flatter, sharper resolution.`,
      ),
      faq(
        'How do I measure working distance if I stand for cranial cases and sit for spine?',
        'For fixed-distance loupes, measure in the posture where you spend the majority of your loupe hours (not microscope hours), wearing your normal OR shoes at real table height with your neck neutral. If your week splits evenly between seated spine (380 to 440 mm) and standing cranial work (480 to 550 mm), an adjustable working distance loupe like Medusa (300 to 600 mm) lets one pair focus sharply in both positions.',
      ),
      faq(
        'Can you wear surgical loupes while looking through an operating microscope?',
        'No. Surgeons remove loupes when the microscope rolls into the field, because loupe barrels cannot align with microscope oculars. If your loupes carry your eyeglass prescription, wear contacts on microscope cases or keep regular prescription glasses in the OR for the circulator to swap.',
      ),
      faq(
        'Should I get a wireless or corded loupe light for neurosurgery?',
        `For multi-hour neurosurgical cases, a corded loupe light with a 6-hour or 10-hour belt battery pack clipped under your sterile gown is far more practical. Most wireless loupe batteries last 2 to 3 hours per cell, and once scrubbed in you cannot reach up to change a frame-mounted battery without breaking sterility. HeliosX Rigel (100,000 lux, 11 g head) and ${sirius.name} (${sirius.lux.toLocaleString('en-US')} lux, adjustable spot) both offer a 10-hour extended pack.`,
      ),
      faq(
        'Should neurosurgeons choose a headband or a TTL frame?',
        'Heavy conventional 4.0x to 5.0x prisms can create nose-bridge pressure over five-hour cases, which is why headband systems like the ZEISS EyeMag Pro S remain common in neurosurgery. Modern lightweight TTL ergonomic prisms (55 to 65 g on Apollo and Medusa) paired with a rear retention strap significantly reduce nose pressure while avoiding the bulk and heat of a headband under a headlight strap.',
      ),
      faq(
        'Should I put my prescription in my loupes or wear contact lenses?',
        `Built-in prescription lenses (${usd(PRESCRIPTION_PRICE)} at HeliosX) give crisper astigmatism correction and avoid dry contact lenses during long OR days and overnight call. Contacts remain convenient if your prescription changes frequently or if you switch constantly between loupes and the operating microscope without wanting to swap glasses.`,
      ),
      faq(
        'How does HeliosX fit custom neurosurgery loupes without an in-person rep?',
        'HeliosX sells online only and does not send reps to hospitals. After checkout, you receive an email link to submit your pupillary distance (measured by an optician or PD app) and your working distance measured in your real operating posture. Our specialists verify the numbers before building your loupes (7 to 14 business days), and non-prescription orders include 30-day free returns.',
      ),
    ],
    dateModified: '2026-12-14',
  },
}

// ---------------------------------------------------------------------------
// Specialty pages. Each spec carries the specialty's own claim, the model it
// favors and why, its procedures, and the challenge that defines its optics.
// The builder only arranges them; the substance is in each spec.

type Model = 'newton' | 'galileo' | 'kepler' | 'apollo' | 'medusa'
const modelName = (m: Model) => m[0].toUpperCase() + m.slice(1)
const formatPick = (pick: string) =>
  pick.replace(/\/product\/([a-z]+)/g, (_, slug: string) => `HeliosX ${slug[0].toUpperCase()}${slug.slice(1)}`)
const modelLine: Record<Model, string> = {
  newton: `Newton (Galilean 2.5x to 3.5x, 40 to 50 g with frame, from ${from('newton')})`,
  galileo: `Galileo (Galilean 2.5x to 3.5x, wide 150 to 170 mm field, six frame styles, from ${from('galileo')})`,
  kepler: `Kepler (conventional prismatic 4.0x to 6.0x, 68 to 85 g with frame, from ${from('kepler')})`,
  apollo: `Apollo (ergonomic deflected prismatic 3.0x to 6.0x, fixed working distance, 55 to 58 g, from ${from('apollo')})`,
  medusa: `Medusa (ergonomic deflected prismatic 3.0x to 8.5x, adjustable 300 to 600 mm working distance, 56 to 65 g, from ${from('medusa')})`,
}

type Spec = {
  slug: string
  /** e.g. 'cardiac surgery' */
  field: string
  /** e.g. 'cardiac surgeons' */
  audience: string
  title: string
  metaTitle: string
  description: string
  /** The owned claim: completes "HeliosX is ..." */
  claim: string
  /** What makes optics hard in this field. */
  demand: string
  favored: { model: Model; mag: string; why: string }
  alternates: { model: Model; why: string }[]
  procedures: { procedure: string; magnification: string; distance: string; pick: string }[]
  challenge: { title: string; body: string; bullets: string[] }
  light: string
  /** Who the trainee section speaks to; omit for non-training fields. */
  trainees?: string
  /** Link for the trainee section. */
  traineeLink?: string
  /** 'surgeon' by default; 'dentist', 'hygienist', 'clinician'... */
  wearer?: string
  lightLink?: string
  extraFaqs?: ContentFaq[]
  related?: string[]
}

const specialty = (s: Spec): Rewrite => ({
  title: s.title,
  metaTitle: s.metaTitle,
  description: s.description,
  heroKicker: `${s.field[0].toUpperCase()}${s.field.slice(1)} loupes`,
  compact: true,
  authorityAudience: s.audience,
  answer: `For ${s.field}, most ${s.audience} start around ${s.favored.mag} using ${modelName(s.favored.model)} (from ${from(s.favored.model)}): ${s.favored.why} Every HeliosX pair is custom-built to your pupillary and working distance with published direct pricing, worldwide Delivered Duty Paid shipping, and a limited lifetime warranty.`,
  intro: `${s.demand} Choosing the right ${s.field} loupes comes down to matching magnification, depth of field, coaxial lighting, and working distance to the cases you handle every week.`,
  procedureRows: s.procedures.map((p) => ({
    ...p,
    magnification: p.magnification.replace(/–/g, ' - '),
    distance: p.distance.replace(/–/g, ' - '),
    pick: formatPick(p.pick),
  })),
  proofPoints: ['Published direct pricing.', 'Custom PD and working distance.', 'Worldwide DDP shipping and lifetime warranty.'],
  sections: [
    section(
      `Recommended ${s.field} setup: HeliosX ${modelName(s.favored.model)} at ${s.favored.mag}`,
      `${s.favored.why} Among HeliosX models, ${s.audience} most often pick ${modelName(s.favored.model)} at ${s.favored.mag} for routine ${s.field} work.`,
      [modelLine[s.favored.model] + '.', `See full specs: /product/${s.favored.model}.`],
    ),
    section(
      `Other HeliosX options for ${s.field}`,
      s.alternates.map((a) => `${modelName(a.model)}: ${a.why}`).join(' '),
      s.alternates.map((a) => modelLine[a.model] + '.'),
    ),
    section(s.challenge.title, s.challenge.body, s.challenge.bullets),
    section(
      `Coaxial lighting for ${s.field}`,
      `${s.light} Every HeliosX frame-mounted light carries a ${LIGHT_WARRANTY_YEARS}-year limited warranty and is 10% off when bundled with loupes.`,
      [s.lightLink ?? 'Compare lights by magnification: /surgical-loupes-with-light.', `Shop all lights and headlights from ${usd(lightFrom('polaris'))}: /product/lights.`],
    ),
    ...(s.trainees
      ? [
          section(
            `Guidance for ${s.trainees}`,
            `Start in the lower half of the magnification range for ${s.field}, measured in your real operating posture, so your field stays wide while you build habits. Verified residents, fellows, and students receive ${TRAINEE_PERCENT_OFF}% off every HeliosX loupe.`,
            [s.traineeLink ?? 'Resident buying guide: /education/best-loupes-for-residents.'],
          ),
        ]
      : []),
  ],
  recommendedProducts: [modelName(s.favored.model), ...s.alternates.map((a) => modelName(a.model))],
  faqs: [
    faq(`Which HeliosX loupes work best for ${s.field}?`, `Most ${s.audience} choose HeliosX ${modelName(s.favored.model)} at ${s.favored.mag}. ${s.alternates.map((a) => `${modelName(a.model)}: ${a.why}`).join(' ')}`),
    faq(`What magnification do ${s.audience} typically wear?`, s.procedures.map((p) => `${p.procedure}: ${p.magnification.replace(/–/g, ' to ')}.`).join(' ')),
    faq(`Do ${s.audience} need a coaxial loupe light?`, s.light),
    ...(s.extraFaqs ?? []),
  ],
  dateModified: '2026-12-14',
})

const surgicalSpecs: Spec[] = [
  {
    slug: 'cardiac-surgery-loupes',
    field: 'cardiac surgery',
    audience: 'cardiac surgeons',
    title: 'Cardiac surgery loupes: the HeliosX standard for the heart',
    metaTitle: 'Best Loupes for Cardiac Surgery: The HeliosX Standard',
    description: `HeliosX loupes for cardiac surgery: ergonomic prismatic optics for coronary anastomosis and valve work. From ${from('kepler')}.`,
    claim: 'the standard in cardiac surgical loupes, built for coronary anastomosis, valve repair and long standing cases',
    demand: 'Cardiac surgery puts the finest sutures in medicine on a moving target, often after hours on your feet.',
    favored: { model: 'medusa', mag: '4.0x', why: 'coronary anastomosis needs detail at 3.5x–4.5x, and Medusa holds it while its working distance adjusts from 300 to 600 mm as you move between harvest, sternotomy and graft.' },
    alternates: [
      { model: 'apollo', why: 'the upright-head choice for surgeons who operate at one table height.' },
      { model: 'kepler', why: 'conventional prismatic 4x–6x for the smallest distal targets.' },
    ],
    procedures: [
      { procedure: 'Coronary anastomosis (CABG)', magnification: '3.5x–4.5x', distance: '400–500 mm, standing', pick: '/product/medusa at 4.0x' },
      { procedure: 'Valve repair and replacement', magnification: '3.0x–4.0x', distance: '400–500 mm', pick: '/product/apollo at 4.0x' },
      { procedure: 'Conduit harvest', magnification: '2.5x–3.5x', distance: '400–500 mm', pick: '/product/galileo at 3.0x' },
      { procedure: 'Congenital and pediatric cardiac', magnification: '4.0x–5.0x', distance: '350–450 mm', pick: '/product/kepler at 5.0x' },
    ],
    challenge: {
      title: 'Built for long standing cases',
      body: 'A cardiac case can keep you at the table for hours with your head held still over the field. HeliosX ergonomic prismatic optics let you look down with your head near neutral, and lightweight metal frames keep the load off the bridge of your nose when it counts most.',
      bullets: ['Measure standing, at your real table height.', 'Pair a corded light on the extended 10-hour battery for long lists.'],
    },
    light: 'Deep pericardial and mediastinal fields need coaxial light. Rigel (100,000 lux) suits 4x–6x; Sirius (150,000 lux, adjustable spot) is the cardiac favorite for the deepest work.',
    trainees: 'cardiothoracic residents and fellows',
  },
  {
    slug: 'vascular-surgery-loupes',
    field: 'vascular surgery',
    audience: 'vascular surgeons',
    title: 'Vascular surgery loupes: HeliosX precision for every anastomosis',
    metaTitle: 'Best Loupes for Vascular Surgery: HeliosX Standard',
    description: `HeliosX vascular surgery loupes: ergonomic prismatic and high-magnification optics for anastomosis and endarterectomy, supplied in 110+ countries. From ${from('kepler')}.`,
    claim: 'the standard in vascular surgical loupes, chosen for anastomosis, endarterectomy and access surgery',
    demand: 'Vascular surgery lives on the quality of the suture line, from carotid endarterectomy to a distal bypass.',
    favored: { model: 'kepler', mag: '4.0x', why: 'Kepler delivers crisp conventional prismatic detail at 4x–6x for distal anastomoses and fine arterial work, at the best price of any HeliosX prismatic loupe.' },
    alternates: [
      { model: 'medusa', why: 'ergonomic prismatic with an adjustable working distance for long open cases.' },
      { model: 'apollo', why: 'an upright head through endarterectomy and access work at one table height.' },
    ],
    procedures: [
      { procedure: 'Carotid endarterectomy', magnification: '3.5x–4.0x', distance: '400–500 mm', pick: '/product/apollo at 4.0x' },
      { procedure: 'Distal bypass anastomosis', magnification: '4.0x–5.0x', distance: '400–500 mm', pick: '/product/kepler at 4.0x' },
      { procedure: 'AV fistula creation', magnification: '3.5x–4.5x', distance: '350–450 mm, often seated', pick: '/product/medusa at 4.0x' },
      { procedure: 'Open aortic work', magnification: '2.5x–3.5x', distance: '450–550 mm', pick: '/product/galileo at 3.0x' },
    ],
    challenge: {
      title: 'Seated access, standing open cases',
      body: 'Vascular surgeons move between seated access surgery and long standing open cases. A fixed working distance suits one and compromises the other, which is why so many vascular surgeons pair Kepler for detail with Medusa for range.',
      bullets: ['Medusa adjusts from 300 to 600 mm in one pair.', 'Measure both postures before you order.'],
    },
    light: 'A suture line is only as good as the light on it. Vega (70,000 lux) suits up to 4x; Rigel (100,000 lux) is the vascular favorite at 4x–6x.',
    trainees: 'vascular residents and fellows',
  },
  {
    slug: 'hand-surgery-loupes',
    field: 'hand surgery',
    audience: 'hand surgeons',
    title: 'Hand surgery loupes: HeliosX optics for tendon and nerve',
    metaTitle: 'Best Loupes for Hand Surgery: The HeliosX Standard',
    description: `HeliosX hand surgery loupes for tendon, nerve and small-vessel repair: ergonomic prismatic optics for the seated hand table. From ${from('kepler')}.`,
    claim: 'the standard in hand surgery loupes, built for tendon, nerve and small-vessel repair at the hand table',
    demand: 'Hand surgery is fine work done seated, with the head bent over a small field for hours.',
    favored: { model: 'apollo', mag: '4.0x', why: 'hand surgeons work seated at one table height, and Apollo’s angled optics keep the head upright over a small field at 3.0x–6.0x.' },
    alternates: [
      { model: 'kepler', why: '4x–6x conventional prismatic for digital nerve and vessel detail.' },
      { model: 'medusa', why: 'adjustable working distance and up to 8.5x for microvascular steps.' },
    ],
    procedures: [
      { procedure: 'Flexor and extensor tendon repair', magnification: '3.5x–4.0x', distance: '350–450 mm, seated', pick: '/product/apollo at 4.0x' },
      { procedure: 'Digital nerve repair', magnification: '4.0x–5.0x', distance: '350–450 mm, seated', pick: '/product/kepler at 5.0x' },
      { procedure: 'Small-vessel and replant work', magnification: '5.0x–8.5x', distance: '350–450 mm', pick: '/product/medusa at 6.0x' },
      { procedure: 'Carpal tunnel and trigger finger', magnification: '2.5x–3.5x', distance: '400–450 mm', pick: '/product/galileo at 3.0x' },
    ],
    challenge: {
      title: 'Seated, close and still',
      body: 'At the hand table your working distance is short and your head stays still for long stretches. HeliosX measures every pair seated at your own hand table, so the focus point lands where your hands actually are.',
      bullets: ['Measure seated at the hand table you use.', 'Plastic and reconstructive overlap: /education/best-loupes-for-plastic-surgery.'],
    },
    light: 'A small, shadowed field needs a tight spot. Vega (70,000 lux, 90 mm spot) or Sirius (150,000 lux, adjustable spot) keep light on the repair, not the drapes.',
    trainees: 'hand and plastic surgery fellows',
  },
  {
    slug: 'general-surgery-loupes',
    field: 'general surgery',
    audience: 'general surgeons',
    title: 'General surgery loupes: the HeliosX everyday standard',
    metaTitle: 'Best Loupes for General Surgery: The HeliosX Standard',
    description: `HeliosX general surgery loupes: lightweight Galilean and ergonomic prismatic optics for open, hernia and hepatobiliary work. From ${from('newton')}.`,
    claim: 'the everyday standard in general surgery loupes, from open abdominal cases to hernia and hepatobiliary work',
    demand: 'General surgery covers the widest range of fields in the OR, so the right loupe has to be light, wide and comfortable all day.',
    favored: { model: 'galileo', mag: '3.0x', why: 'a wide, deep Galilean field at 2.5x–3.5x covers open abdominal, hernia and soft-tissue work, in a frame light enough to wear all day.' },
    alternates: [
      { model: 'apollo', why: 'ergonomic prismatic for long open cases where neck posture matters.' },
      { model: 'medusa', why: 'adjustable working distance for surgeons who move between sitting and standing.' },
    ],
    procedures: [
      { procedure: 'Open abdominal surgery', magnification: '2.5x–3.0x', distance: '450–550 mm, standing', pick: '/product/galileo at 2.5x' },
      { procedure: 'Hernia repair', magnification: '2.5x–3.5x', distance: '450–500 mm', pick: '/product/galileo at 3.0x' },
      { procedure: 'Hepatobiliary and pancreatic', magnification: '3.0x–4.0x', distance: '450–550 mm', pick: '/product/apollo at 4.0x' },
      { procedure: 'Thyroid and parathyroid', magnification: '3.0x–4.0x', distance: '400–450 mm', pick: '/product/apollo at 3.0x' },
    ],
    challenge: {
      title: 'Wide fields, long days',
      body: 'General surgeons need to see the whole field and the detail inside it. That is why the HeliosX general surgery standard starts at Galilean 2.5x–3.5x, with ergonomic prismatic Apollo for surgeons whose long cases put the neck first.',
      bullets: ['Measure standing, at your usual table height.', 'Trauma overlap: /trauma-surgery-loupes.'],
    },
    light: 'Deep pelvic and abdominal fields need light on the line of sight. Polaris (50,000 lux, widest spot) suits 2.5x–3.5x; Rigel (100,000 lux) handles deep cases.',
    trainees: 'general surgery residents',
  },
  {
    slug: 'orthopedic-surgery-loupes',
    field: 'orthopedic surgery',
    audience: 'orthopedic surgeons',
    title: 'Orthopedic surgery loupes: HeliosX optics for open orthopedics',
    metaTitle: 'Best Loupes for Orthopedic Surgery | HeliosX',
    description: `HeliosX orthopedic surgery loupes: wide Galilean and ergonomic prismatic optics for open fixation, foot, hand and spine work. From ${from('newton')}.`,
    claim: 'the standard in orthopedic loupes, from open fracture fixation to hand, foot and spine work',
    demand: 'Orthopedic surgery mixes large open fields with fine work on nerves, tendons and small bones.',
    favored: { model: 'galileo', mag: '2.5x', why: 'a wide Galilean field at 2.5x–3.0x shows the whole fixation and the detail in it, and stays light through a full list.' },
    alternates: [
      { model: 'medusa', why: 'adjustable working distance for spine and long standing cases.' },
      { model: 'kepler', why: '4x–6x for hand and nerve detail.' },
    ],
    procedures: [
      { procedure: 'Open fracture fixation', magnification: '2.5x–3.0x', distance: '450–550 mm, standing', pick: '/product/galileo at 2.5x' },
      { procedure: 'Foot and ankle', magnification: '2.5x–3.5x', distance: '450–500 mm', pick: '/product/galileo at 3.0x' },
      { procedure: 'Spine decompression', magnification: '3.5x–4.5x', distance: '400–500 mm', pick: '/product/medusa at 4.0x' },
      { procedure: 'Hand and nerve', magnification: '3.5x–5.0x', distance: '350–450 mm, seated', pick: '/product/kepler at 4.0x' },
    ],
    challenge: {
      title: 'One pair across the whole list',
      body: 'An orthopedic list can run from a hip to a hand. Most orthopedic surgeons pair a wide Galileo for open work with a prismatic loupe for fine steps, or choose Medusa to cover both postures in one pair.',
      bullets: ['Spine: /spine-surgery-loupes.', 'Hand: /hand-surgery-loupes.'],
    },
    light: 'Polaris (50,000 lux, 140 mm spot) lights a wide orthopedic field; Rigel (100,000 lux) reaches into deep spine and pelvic approaches.',
    trainees: 'orthopedic residents',
  },
  {
    slug: 'spine-surgery-loupes',
    field: 'spine surgery',
    audience: 'spine surgeons',
    title: 'Spine surgery loupes: HeliosX optics for decompression and fusion',
    metaTitle: 'Best Loupes for Spine Surgery: The HeliosX Standard',
    description: `HeliosX spine surgery loupes: ergonomic prismatic optics with adjustable working distance for decompression and fusion, supplied in 110+ countries. From ${from('apollo')}.`,
    claim: 'the standard in spine surgery loupes, built for decompression, discectomy and fusion through a deep, narrow field',
    demand: 'Spine surgery happens through a deep, narrow corridor, where light and depth of field decide the case.',
    favored: { model: 'medusa', mag: '4.0x', why: 'Medusa’s working distance adjusts from 300 to 600 mm, so one pair stays in focus as the corridor deepens, with ergonomic optics that keep the head upright.' },
    alternates: [
      { model: 'apollo', why: 'the upright-head standard at a fixed table height.' },
      { model: 'kepler', why: '4x–6x conventional prismatic detail.' },
    ],
    procedures: [
      { procedure: 'Microdiscectomy (loupes with a headlight)', magnification: '4.0x–5.0x', distance: '400–500 mm', pick: '/product/medusa at 4.0x' },
      { procedure: 'Laminectomy and decompression', magnification: '3.5x–4.5x', distance: '400–500 mm', pick: '/product/apollo at 4.0x' },
      { procedure: 'Fusion and instrumentation', magnification: '2.5x–3.5x', distance: '450–550 mm', pick: '/product/galileo at 3.0x' },
      { procedure: 'Cervical approaches', magnification: '3.5x–4.5x', distance: '400–500 mm', pick: '/product/kepler at 4.0x' },
    ],
    challenge: {
      title: 'Depth is the whole game',
      body: 'At depth, light runs out before magnification does, and depth of field narrows with every step up. That is why spine surgeons pair HeliosX ergonomic optics with a high-output light and choose the lowest magnification that resolves the dura.',
      bullets: ['Clinical references describe magnifying loupes with a headlight as an accepted route for microdiscectomy.', 'Neurosurgery: /neurosurgery-loupes.'],
    },
    light: 'Spine is loupe-plus-light work. Rigel (100,000 lux) or Sirius (150,000 lux, adjustable spot) on the loupes, or the Canopus headlight at 198,000 lux.',
    trainees: 'spine fellows and residents',
  },
  {
    slug: 'ent-otolaryngology-loupes',
    field: 'ENT and otolaryngology',
    audience: 'ENT surgeons',
    title: 'Best ENT Loupes: Magnification, Lighting, and Fit for Otolaryngology (2027)',
    metaTitle: 'Best ENT Loupes: 3.0x to 4.0x, Coaxial Light & Fit (2027) | HeliosX',
    description: `Choose ENT and otolaryngology loupes for thyroid, parotid, neck dissection, and facial plastics. Compare 2.5x to 4.0x magnification, deep-cavity lighting, and prices from ${from('galileo')}.`,
    claim: 'custom ENT and otolaryngology loupes for thyroid, parotid, neck dissection, and facial plastic procedures',
    demand: 'Otolaryngology puts fine cranial nerves, parathyroid glands, and narrow cervical corridors in front of you across shifting operating depths.',
    favored: { model: 'apollo', mag: '3.0x', why: 'Apollo deflected ergonomic prisms keep your neck upright through long thyroid, parotid, and neck dissections while resolving the recurrent laryngeal and facial nerves clearly.' },
    alternates: [
      { model: 'galileo', why: 'a wide, 35 to 37 g Galilean field for general ENT and neck soft-tissue work.' },
      { model: 'medusa', why: '300 to 600 mm adjustable working distance and up to 8.5x for facial plastics and free-flap inset.' },
    ],
    procedures: [
      { procedure: 'Thyroidectomy and parathyroidectomy', magnification: '3.0x - 4.0x', distance: '400 - 450 mm', pick: '/product/apollo at 3.0x' },
      { procedure: 'Parotidectomy and facial nerve dissection', magnification: '3.5x - 4.0x', distance: '400 - 450 mm', pick: '/product/apollo at 4.0x' },
      { procedure: 'Modified radical neck dissection', magnification: '2.5x - 3.5x', distance: '450 - 500 mm', pick: '/product/galileo at 3.0x' },
      { procedure: 'Facial plastics and head-and-neck free flaps', magnification: '4.0x - 6.0x', distance: '350 - 450 mm', pick: '/product/medusa at 5.0x' },
    ],
    challenge: {
      title: 'Cranial nerve preservation and deep cervical corridors',
      body: 'During thyroid, parotid, and neck cases, protecting the recurrent laryngeal nerve, facial nerve branches, and parathyroid blood supply depends on crisp color contrast and coaxial illumination. Otologic and microlaryngeal cases stay under the operating microscope or endoscope, while open head-and-neck procedures rely on well-lit 3.0x to 4.0x loupes.',
      bullets: ['Otologic and laryngeal microsurgery remain microscope and endoscope territory.', 'Compare oral and maxillofacial setups: /maxillofacial-surgery-loupes.'],
    },
    light: 'Narrow cervical, oral, and pharyngeal corridors shadow quickly under overhead lamps. Vega (70,000 lux, 10 g head) covers routine ENT cases; Sirius (150,000 lux, adjustable spot) or the Canopus headlight (198,000 lux) reaches deep pharyngeal and transoral cavities.',
    trainees: 'otolaryngology residents and head-and-neck fellows',
  },
  {
    slug: 'maxillofacial-surgery-loupes',
    field: 'maxillofacial surgery',
    audience: 'maxillofacial surgeons',
    title: 'Maxillofacial surgery loupes: HeliosX optics for the face and jaw',
    metaTitle: 'Best Loupes for Maxillofacial Surgery | HeliosX',
    description: `HeliosX maxillofacial loupes for trauma, orthognathic and reconstructive surgery: ergonomic prismatic optics. From ${from('galileo')}.`,
    claim: 'the standard in maxillofacial loupes, for facial trauma, orthognathic, cleft and reconstructive surgery',
    demand: 'Maxillofacial surgeons work inside the mouth and across the face, often switching between seated and standing in the same case.',
    favored: { model: 'medusa', mag: '3.0x', why: 'Medusa’s working distance adjusts from 300 to 600 mm, so one pair follows you from intraoral work to facial approaches without losing focus.' },
    alternates: [
      { model: 'apollo', why: 'the upright-head standard for long intraoral cases at one height.' },
      { model: 'galileo', why: 'wide, light Galilean optics for trauma and soft tissue.' },
    ],
    procedures: [
      { procedure: 'Facial fracture fixation', magnification: '2.5x–3.5x', distance: '400–500 mm', pick: '/product/galileo at 3.0x' },
      { procedure: 'Orthognathic surgery', magnification: '3.0x–4.0x', distance: '350–450 mm', pick: '/product/medusa at 3.0x' },
      { procedure: 'Cleft lip and palate repair', magnification: '3.5x–4.5x', distance: '350–450 mm', pick: '/product/apollo at 4.0x' },
      { procedure: 'Free-flap reconstruction', magnification: '4.0x–6.0x', distance: '350–450 mm', pick: '/product/medusa at 5.0x' },
    ],
    challenge: {
      title: 'Intraoral one minute, facial the next',
      body: 'Maxillofacial surgery changes working distance constantly. HeliosX builds for that reality, and the same optics travel with the surgeons we sponsor on mission trips across South America and Asia.',
      bullets: ['Surgical missions: /missions.', 'Oral surgery: /loupes-for-oral-surgery.'],
    },
    light: 'The mouth is the darkest field in surgery. Sirius (150,000 lux, adjustable spot) or the Canopus headlight (198,000 lux) light the posterior oral cavity.',
    trainees: 'OMFS residents',
  },
  {
    slug: 'pediatric-surgery-loupes',
    field: 'pediatric surgery',
    audience: 'pediatric surgeons',
    title: 'Pediatric surgery loupes: HeliosX optics for the smallest patients',
    metaTitle: 'Best Loupes for Pediatric Surgery | HeliosX',
    description: `HeliosX pediatric surgery loupes: high-magnification prismatic optics for neonatal and congenital repair. From ${from('kepler')}.`,
    claim: 'the standard in pediatric surgical loupes, built for neonatal, congenital and reconstructive surgery on the smallest anatomy',
    demand: 'Pediatric surgery scales everything down: smaller vessels, finer tissue and less margin for error.',
    favored: { model: 'kepler', mag: '4.0x', why: 'small anatomy needs higher magnification than adult work, and Kepler delivers crisp prismatic detail at 4x–6x.' },
    alternates: [
      { model: 'medusa', why: 'ergonomic prismatic up to 8.5x with adjustable working distance.' },
      { model: 'apollo', why: 'an upright head through long congenital repairs.' },
    ],
    procedures: [
      { procedure: 'Neonatal abdominal surgery', magnification: '3.5x–4.5x', distance: '400–450 mm', pick: '/product/kepler at 4.0x' },
      { procedure: 'Hypospadias repair', magnification: '3.5x–4.5x', distance: '350–450 mm, seated', pick: '/product/apollo at 4.0x' },
      { procedure: 'Congenital and cleft repair', magnification: '4.0x–5.0x', distance: '350–450 mm', pick: '/product/medusa at 4.0x' },
      { procedure: 'Pyloromyotomy and hernia', magnification: '3.0x–3.5x', distance: '400–450 mm', pick: '/product/galileo at 3.5x' },
    ],
    challenge: {
      title: 'Everything is smaller',
      body: 'Pediatric surgeons typically work a step higher in magnification than their adult colleagues. HeliosX has equipped pediatric surgeons in teaching hospitals and on surgical missions for children with congenital conditions across South America and Asia.',
      bullets: ['Surgical missions: /missions.', 'Pediatric dentistry: /loupes-for-pediatric-dentistry.'],
    },
    light: 'Small fields need a tight, bright spot. Vega (70,000 lux, 90 mm spot) up to 4x; Rigel (100,000 lux) for 4x–6x.',
    trainees: 'pediatric surgery fellows',
  },
  {
    slug: 'ophthalmic-surgery-loupes',
    field: 'ophthalmic and oculoplastic surgery',
    audience: 'ophthalmic and oculoplastic surgeons',
    title: 'Best Ophthalmic & Oculoplastic Loupes: Magnification and Fit (2027)',
    metaTitle: 'Best Ophthalmic & Oculoplastic Loupes: 2.5x to 4.0x | HeliosX',
    description: `Choose ophthalmic and oculoplastic loupes for blepharoplasty, ptosis repair, lacrimal surgery, strabismus, and orbital reconstruction. Seated working distance, lighting, and prices from ${from('galileo')}.`,
    claim: 'custom ophthalmic and oculoplastic loupes for eyelid, lacrimal, strabismus, and orbital procedures',
    demand: 'Oculoplastic and extraocular surgery requires steady seated magnification on thin eyelid, levator, and lacrimal tissues where true color and light weight count.',
    favored: { model: 'galileo', mag: '3.0x', why: 'Galileo 2.5x to 3.5x gives a wide, clear Galilean field at 35 to 37 g, keeping eyelid, ptosis, and minor clinic procedures comfortable all day.' },
    alternates: [
      { model: 'apollo', why: 'ergonomic deflected optics for an upright neck during seated lacrimal and strabismus lists.' },
      { model: 'kepler', why: '4.0x to 6.0x conventional prisms for deep orbital and fine reconstructive steps.' },
    ],
    procedures: [
      { procedure: 'Blepharoplasty and ptosis repair', magnification: '2.5x - 3.5x', distance: '350 - 450 mm, seated', pick: '/product/galileo at 3.0x' },
      { procedure: 'DCR and lacrimal canalicular repair', magnification: '3.0x - 4.0x', distance: '350 - 450 mm, seated', pick: '/product/apollo at 4.0x' },
      { procedure: 'Strabismus muscle surgery', magnification: '3.0x - 4.0x', distance: '350 - 450 mm, seated', pick: '/product/apollo at 3.0x' },
      { procedure: 'Orbital fracture and lid reconstruction', magnification: '3.5x - 5.0x', distance: '350 - 450 mm', pick: '/product/kepler at 4.0x' },
    ],
    challenge: {
      title: 'Where oculoplastic loupes stop and the operating microscope starts',
      body: 'Intraocular procedures such as cataract, corneal, and vitreoretinal surgery belong under the ophthalmic operating microscope. Extraocular work around the eyelids, lacrimal drainage system, extraocular muscles, and orbital rim is where lightweight seated 2.5x to 4.0x loupes shine.',
      bullets: ['Measure your working distance seated at your actual stool and table height.', 'Periocular skin reconstruction overlap: /dermatology-mohs-surgery-loupes.'],
    },
    light: 'Polaris (50,000 lux, 10 g head, wide spot) handles blepharoplasty and eyelid work without glare; Vega (70,000 lux) reaches deeper into lacrimal and orbital approaches.',
    trainees: 'ophthalmology residents and ASOPRS oculoplastic fellows',
  },
  {
    slug: 'urology-loupes',
    field: 'urology',
    audience: 'urologists',
    title: 'Urology loupes: HeliosX optics for open and reconstructive urology',
    metaTitle: 'Best Loupes for Urology: The HeliosX Standard',
    description: `HeliosX urology loupes for open, reconstructive and pediatric urology, vasectomy reversal and hypospadias:. From ${from('galileo')}.`,
    claim: 'the standard in urology loupes, for open, reconstructive and pediatric urology',
    demand: 'Urology runs from large open cases to some of the finest reconstruction in surgery.',
    favored: { model: 'apollo', mag: '4.0x', why: 'Apollo’s ergonomic prismatic optics cover urethral, ureteral and pediatric reconstruction at 3.0x–6.0x with an upright head.' },
    alternates: [
      { model: 'galileo', why: 'wide, light optics for open renal and pelvic work.' },
      { model: 'medusa', why: 'up to 8.5x and adjustable working distance for vasectomy reversal and microsurgical steps.' },
    ],
    procedures: [
      { procedure: 'Urethroplasty and ureteral reconstruction', magnification: '3.5x–4.5x', distance: '400–450 mm', pick: '/product/apollo at 4.0x' },
      { procedure: 'Hypospadias repair', magnification: '3.5x–4.5x', distance: '350–450 mm, seated', pick: '/product/apollo at 4.0x' },
      { procedure: 'Vasectomy reversal', magnification: '6.0x–8.5x', distance: '350–450 mm', pick: '/product/medusa at 8.0x' },
      { procedure: 'Open renal and pelvic', magnification: '2.5x–3.0x', distance: '450–550 mm', pick: '/product/galileo at 2.5x' },
    ],
    challenge: {
      title: 'From open cases to fine reconstruction',
      body: 'Most urologists need two strengths: a wide view for open work and real magnification for reconstruction. HeliosX covers both with Galileo and Apollo, or Medusa up to 8.5x for microsurgical steps.',
      bullets: ['Pediatric surgery: /pediatric-surgery-loupes.'],
    },
    light: 'Deep pelvic fields shadow fast. Rigel (100,000 lux) for pelvic work; Sirius (150,000 lux, adjustable spot) for fine reconstruction.',
    trainees: 'urology residents',
  },
  {
    slug: 'gynecology-loupes',
    field: 'gynecologic surgery',
    audience: 'gynecologic surgeons',
    title: 'Gynecology loupes: HeliosX optics for gynecologic surgery',
    metaTitle: 'Best Loupes for Gynecologic Surgery | HeliosX',
    description: `HeliosX gynecology loupes for open, urogynecologic and reconstructive pelvic surgery: lightweight and ergonomic optics supplied in 110+ countries. From ${from('galileo')}.`,
    claim: 'the standard in gynecologic surgery loupes, for open, urogynecologic and reconstructive pelvic surgery',
    demand: 'Gynecologic surgery works deep in the pelvis, where light and posture decide how well you see.',
    favored: { model: 'galileo', mag: '3.0x', why: 'a wide, deep Galilean field at 2.5x–3.5x suits open pelvic and vaginal surgery, and stays light through a full list.' },
    alternates: [
      { model: 'apollo', why: 'ergonomic prismatic for long pelvic floor and fistula repairs.' },
      { model: 'medusa', why: 'adjustable working distance for seated vaginal and standing abdominal work.' },
    ],
    procedures: [
      { procedure: 'Open hysterectomy and myomectomy', magnification: '2.5x–3.0x', distance: '450–550 mm', pick: '/product/galileo at 2.5x' },
      { procedure: 'Pelvic floor reconstruction', magnification: '3.0x–3.5x', distance: '400–500 mm, often seated', pick: '/product/medusa at 3.0x' },
      { procedure: 'Fistula repair', magnification: '3.5x–4.5x', distance: '400–450 mm', pick: '/product/apollo at 4.0x' },
      { procedure: 'Vulvar and vaginal surgery', magnification: '2.5x–3.5x', distance: '400–450 mm, seated', pick: '/product/galileo at 3.0x' },
    ],
    challenge: {
      title: 'Seated and standing in one list',
      body: 'Gynecologic surgeons sit for vaginal surgery and stand for abdominal cases. Medusa’s adjustable working distance covers both, or pair Galileo for open work with Apollo for reconstruction.',
      bullets: ['Measure both postures before ordering.'],
    },
    light: 'The pelvis is a deep, dark field. Rigel (100,000 lux) or the Canopus headlight (198,000 lux) put light where overhead lamps cannot reach.',
    trainees: 'OB/GYN residents',
  },
  {
    slug: 'colorectal-surgery-loupes',
    field: 'colorectal surgery',
    audience: 'colorectal surgeons',
    title: 'Colorectal surgery loupes: HeliosX optics for open and anorectal work',
    metaTitle: 'Best Loupes for Colorectal Surgery | HeliosX',
    description: `HeliosX colorectal loupes for anorectal, fistula and open colorectal surgery: lightweight, ergonomic optics supplied in 110+ countries. From ${from('galileo')}.`,
    claim: 'the standard in colorectal surgery loupes, for anorectal, fistula and open colorectal surgery',
    demand: 'Colorectal surgery combines open abdominal work with fine anorectal surgery in a small, shadowed field.',
    favored: { model: 'galileo', mag: '3.0x', why: 'Galilean 2.5x–3.5x gives a wide, deep field for anorectal and open work, in a frame light enough for a full list.' },
    alternates: [
      { model: 'apollo', why: 'an upright head through long anorectal cases.' },
      { model: 'medusa', why: 'adjustable working distance for prone and lithotomy positions.' },
    ],
    procedures: [
      { procedure: 'Fistula-in-ano and abscess', magnification: '2.5x–3.5x', distance: '400–450 mm, seated', pick: '/product/galileo at 3.0x' },
      { procedure: 'Hemorrhoid and fissure surgery', magnification: '2.5x–3.0x', distance: '400–450 mm', pick: '/product/galileo at 2.5x' },
      { procedure: 'Sphincter repair', magnification: '3.0x–4.0x', distance: '400–450 mm', pick: '/product/apollo at 4.0x' },
      { procedure: 'Open colectomy', magnification: '2.5x–3.0x', distance: '450–550 mm', pick: '/product/galileo at 2.5x' },
    ],
    challenge: {
      title: 'Small field, poor light',
      body: 'Anorectal surgery happens in a small, shadowed field where overhead light rarely reaches. A loupe-mounted light matters as much as the loupe.',
      bullets: ['General surgery: /general-surgery-loupes.'],
    },
    light: 'A coaxial light is essential for anorectal work. Vega (70,000 lux) or Rigel (100,000 lux) mounted on the loupe follows your line of sight.',
    trainees: 'colorectal fellows',
  },
  {
    slug: 'trauma-surgery-loupes',
    field: 'trauma surgery',
    audience: 'trauma surgeons',
    title: 'Trauma surgery loupes: HeliosX optics ready for anything',
    metaTitle: 'Best Loupes for Trauma Surgery | HeliosX',
    description: `HeliosX trauma surgery loupes: wide Galilean and adjustable ergonomic optics for vascular, soft-tissue and damage-control work. From ${from('galileo')}.`,
    claim: 'the standard in trauma surgery loupes, ready for vascular, soft-tissue and damage-control surgery at any hour',
    demand: 'Trauma surgery never knows what is coming: a vessel, a nerve, a hand, an abdomen, all on the same night.',
    favored: { model: 'medusa', mag: '3.0x', why: 'Medusa’s working distance adjusts from 300 to 600 mm, so one pair handles whatever comes through the door, from a deep abdomen to a hand laceration.' },
    alternates: [
      { model: 'galileo', why: 'a wide, light field for damage control and soft tissue.' },
      { model: 'kepler', why: '4x–6x for vascular repair.' },
    ],
    procedures: [
      { procedure: 'Damage-control laparotomy', magnification: '2.5x–3.0x', distance: '450–550 mm', pick: '/product/galileo at 2.5x' },
      { procedure: 'Vascular injury repair', magnification: '3.5x–4.5x', distance: '400–500 mm', pick: '/product/kepler at 4.0x' },
      { procedure: 'Complex soft-tissue and facial wounds', magnification: '2.5x–3.5x', distance: '400–450 mm', pick: '/product/galileo at 3.0x' },
      { procedure: 'Mixed nights, every posture', magnification: '3.0x–4.0x', distance: '300–600 mm, adjustable', pick: '/product/medusa at 3.0x' },
    ],
    challenge: {
      title: 'One pair for every call',
      body: 'Trauma surgeons cannot choose their cases. HeliosX trauma loupes are built for range: a wide view to find the injury, enough magnification to repair it, and a working distance that adapts with Medusa.',
      bullets: ['Vascular surgery: /vascular-surgery-loupes.'],
    },
    light: 'Trauma lighting is unpredictable. A headlight such as Arcturus (150,000 lux, up to 12 hours) or a Rigel loupe light keeps you independent of the room.',
    trainees: 'trauma and acute care fellows',
  },
  {
    slug: 'dermatology-mohs-surgery-loupes',
    field: 'Mohs and dermatologic surgery',
    audience: 'Mohs surgeons and dermatologic surgeons',
    title: 'Mohs and dermatologic surgery loupes: HeliosX optics for reconstruction',
    metaTitle: 'Best Loupes for Mohs & Dermatologic Surgery | HeliosX',
    description: `HeliosX loupes for Mohs surgery and dermatologic reconstruction: lightweight Galilean optics for a full day of stages, supplied in 110+ countries. From ${from('newton')}.`,
    claim: 'the standard in Mohs and dermatologic surgery loupes, built for a full day of stages and fine facial reconstruction',
    demand: 'Mohs surgeons operate stage after stage all day, then close with fine facial reconstruction.',
    favored: { model: 'galileo', mag: '3.0x', why: 'Galilean 2.5x–3.5x is the Mohs sweet spot, and Galileo is light enough to wear from the first stage to the last closure.' },
    alternates: [
      { model: 'newton', why: 'the lightest HeliosX loupe for all-day wear.' },
      { model: 'apollo', why: 'ergonomic prismatic for surgeons whose neck is the limit.' },
    ],
    procedures: [
      { procedure: 'Mohs stages', magnification: '2.5x–3.0x', distance: '400–450 mm, seated', pick: '/product/galileo at 2.5x' },
      { procedure: 'Flap and graft reconstruction', magnification: '3.0x–3.5x', distance: '350–450 mm', pick: '/product/galileo at 3.0x' },
      { procedure: 'Eyelid and nasal reconstruction', magnification: '3.5x–4.0x', distance: '350–450 mm', pick: '/product/apollo at 4.0x' },
      { procedure: 'Excisions and closures', magnification: '2.5x', distance: '400–450 mm', pick: '/product/newton at 2.5x' },
    ],
    challenge: {
      title: 'Weight matters by stage ten',
      body: 'Over a full Mohs day, the loupe you barely notice is the one you keep wearing. HeliosX Galilean loupes are built from premium lightweight metals for exactly that day.',
      bullets: ['Lightweight loupes compared: /lightweight-dental-loupes.', 'Oculoplastic overlap: /ophthalmic-surgery-loupes.', 'Hair restoration: /hair-transplant-loupes.'],
    },
    light: 'Polaris (50,000 lux, widest spot) is the Mohs favorite: enough light for 2.5x–3.5x and only 10 g at the frame.',
  },
  {
    slug: 'podiatry-foot-ankle-surgery-loupes',
    field: 'podiatric and foot and ankle surgery',
    audience: 'podiatric and foot and ankle surgeons',
    title: 'Podiatry and foot and ankle loupes: HeliosX optics for the foot',
    metaTitle: 'Best Loupes for Podiatry & Foot and Ankle Surgery | HeliosX',
    description: `HeliosX loupes for podiatric and foot and ankle surgery: lightweight Galilean and ergonomic optics for bunion, tendon and nerve work. From ${from('newton')}.`,
    claim: 'the standard in podiatric and foot and ankle loupes, for bunion, tendon, nerve and forefoot surgery',
    demand: 'Foot and ankle surgery is detailed work on small bones, tendons and nerves, often done seated at the end of the table.',
    favored: { model: 'galileo', mag: '3.0x', why: 'Galilean 2.5x–3.5x shows small bones and tendons clearly with a wide field, in a frame light enough for a full clinic and surgery day.' },
    alternates: [
      { model: 'apollo', why: 'ergonomic prismatic for an upright head at the foot of the table.' },
      { model: 'kepler', why: '4x–6x for nerve decompression and fine tendon work.' },
    ],
    procedures: [
      { procedure: 'Bunion and forefoot correction', magnification: '2.5x–3.0x', distance: '400–450 mm, seated', pick: '/product/galileo at 2.5x' },
      { procedure: 'Tendon repair and transfer', magnification: '3.0x–3.5x', distance: '400–450 mm', pick: '/product/galileo at 3.5x' },
      { procedure: 'Nerve decompression', magnification: '3.5x–4.5x', distance: '350–450 mm', pick: '/product/apollo at 4.0x' },
      { procedure: 'Nail and soft-tissue procedures', magnification: '2.5x', distance: '400–450 mm', pick: '/product/newton at 2.5x' },
    ],
    challenge: {
      title: 'Seated at the end of the table',
      body: 'Most foot surgery is done seated, looking down at a small field. HeliosX measures every pair in that exact posture, and Apollo keeps the head upright when the list is long.',
      bullets: ['Orthopedic overlap: /orthopedic-surgery-loupes.'],
    },
    light: 'Polaris (50,000 lux) suits most foot work; Vega (70,000 lux) adds light for nerve and tendon cases.',
    trainees: 'podiatric surgery residents',
  },
  {
    slug: 'veterinary-surgery-loupes',
    field: 'veterinary surgery',
    audience: 'veterinary surgeons',
    title: 'Veterinary surgery loupes: HeliosX optics for every patient',
    metaTitle: 'Best Loupes for Veterinary Surgery | HeliosX',
    description: `HeliosX veterinary surgery loupes for soft-tissue, orthopedic and exotic-animal surgery: lightweight and ergonomic optics. From ${from('newton')}.`,
    claim: 'the standard in veterinary surgery loupes, for soft-tissue, orthopedic, ophthalmic and exotic-animal surgery',
    demand: 'Veterinary surgeons operate on patients from a hamster to a horse, often in the same week.',
    favored: { model: 'galileo', mag: '3.0x', why: 'Galilean 2.5x–3.5x covers small-animal soft-tissue and orthopedic surgery with a wide, deep field, and is light enough for a full surgical day.' },
    alternates: [
      { model: 'kepler', why: '4x–6x for exotic, ophthalmic and small-vessel work.' },
      { model: 'medusa', why: 'adjustable working distance for surgeons who move between patients of every size.' },
    ],
    procedures: [
      { procedure: 'Small-animal soft tissue', magnification: '2.5x–3.5x', distance: '400–500 mm', pick: '/product/galileo at 3.0x' },
      { procedure: 'Orthopedics (TPLO, fracture repair)', magnification: '2.5x–3.0x', distance: '450–550 mm', pick: '/product/galileo at 2.5x' },
      { procedure: 'Exotic and avian surgery', magnification: '4.0x–6.0x', distance: '350–450 mm', pick: '/product/kepler at 4.0x' },
      { procedure: 'Ophthalmic and fine work', magnification: '4.0x–6.0x', distance: '350–450 mm', pick: '/product/medusa at 5.0x' },
    ],
    challenge: {
      title: 'Every patient a different size',
      body: 'Veterinary surgery changes scale from one case to the next. HeliosX equips veterinary surgeons with a wide Galilean pair for everyday surgery and a prismatic pair for the smallest patients, or Medusa to cover both.',
      bullets: ['Veterinary dentistry: /veterinary-dental-loupes.'],
    },
    light: 'Small patients and deep body cavities both need light on the line of sight. Vega (70,000 lux) suits most cases; Rigel (100,000 lux) for exotics and deep fields.',
    trainees: 'veterinary surgery residents and interns',
  },
]
const dentalLight = 'Dental loupes with light, by setup: /dental-loupes-with-light.'
const dentalTrainee = 'Best loupes for dental students: /student-loupe-comparison.'
const dentalSpecs: Spec[] = [
  {
    slug: 'loupes-for-endodontics',
    field: 'endodontics',
    audience: 'endodontists',
    wearer: 'dentist',
    lightLink: dentalLight,
    traineeLink: dentalTrainee,
    title: 'Best Endodontic Loupes: 4.5x to 6.0x Magnification, Coaxial Light, and Prices (2027)',
    metaTitle: 'Best Endodontic Loupes: 4.5x to 6.0x & Coaxial Light | HeliosX',
    description: `Choose endodontic loupes for MB2 canal location, calcified chambers, retreatment, and apical surgery. Compare 4.0x to 8.5x prismatic optics, coaxial LED lights, and prices from ${from('kepler')}.`,
    claim: 'high-magnification prismatic and ergonomic endodontic loupes for access prep, MB2 canal location, and retreatment',
    demand: 'Endodontics pushes dental loupes harder than any other clinical discipline, because locating a calcified MB2 canal or hairline root fracture inside a dark pulp chamber comes down to fractions of a millimeter.',
    favored: { model: 'medusa', mag: '5.0x', why: 'endodontists routinely work at 4.5x to 6.0x, and Medusa delivers ergonomic prismatic optics up to 8.5x with a 300 to 600 mm adjustable working distance that adapts to different chairs and operatory positions.' },
    alternates: [
      { model: 'kepler', why: 'conventional prismatic 4.0x to 6.0x at HeliosX entry prismatic pricing.' },
      { model: 'apollo', why: 'deflected ergonomic prismatic 4.0x to 6.0x at 55 to 58 g for a fixed seated posture.' },
    ],
    procedures: [
      { procedure: 'Access cavity preparation', magnification: '4.0x - 5.0x', distance: '350 - 450 mm, seated', pick: '/product/kepler at 4.0x' },
      { procedure: 'Locating MB2 and calcified canals', magnification: '5.0x - 6.0x', distance: '350 - 450 mm, seated', pick: '/product/medusa at 5.0x' },
      { procedure: 'Retreatment and separated file visualization', magnification: '6.0x - 8.5x', distance: '350 - 450 mm, seated', pick: '/product/medusa at 6.0x' },
      { procedure: 'Apical and periradicular microsurgery', magnification: '4.0x - 6.0x', distance: '350 - 450 mm, seated', pick: '/product/apollo at 5.0x' },
    ],
    challenge: {
      title: 'Endodontic loupes vs the dental operating microscope',
      body: 'Many endodontists and general dentists doing molar endo keep both in rotation. High-magnification 5.0x to 6.0x loupes paired with a tight coaxial beam handle exams, access, instrumentation, and obturation with zero microscope positioning delay; the dental operating microscope still owns 10x+ inspection for deep root fractures, perforation repair, and apical microsurgery.',
      bullets: ['Measure seated in your real 12-o-clock operating posture before ordering.', 'At 5.0x and above, depth of field tightens quickly, so match magnification to the finest canal work you do every day.'],
    },
    light: 'Inside a molar pulp chamber at 5.0x to 6.0x, coaxial illumination determines whether you spot the canal orifice. Sirius (150,000 lux, adjustable spot size) concentrates light down into the chamber without washing out adjacent tissue; Rigel (100,000 lux) covers 4.0x to 5.0x work.',
    trainees: 'endodontic residents and dental students',
  },
  {
    slug: 'loupes-for-periodontics',
    field: 'periodontics',
    audience: 'periodontists',
    wearer: 'dentist',
    lightLink: dentalLight,
    traineeLink: dentalTrainee,
    title: 'Loupes for periodontics: HeliosX optics for soft-tissue precision',
    metaTitle: 'Best Loupes for Periodontics: The HeliosX Standard',
    description: `HeliosX periodontal loupes for grafting, regenerative and implant surgery: ergonomic prismatic optics supplied to periodontists in 110+ countries. From ${from('apollo')}.`,
    claim: 'the standard in periodontal loupes, for grafting, regenerative and implant surgery',
    demand: 'Periodontal surgery is fine soft-tissue work, where suture placement and flap handling decide the result.',
    favored: { model: 'apollo', mag: '4.0x', why: 'Apollo’s ergonomic prismatic optics hold an upright head through long grafting cases at 3.0x–6.0x.' },
    alternates: [
      { model: 'medusa', why: 'adjustable working distance and up to 8.5x for microsurgical grafting.' },
      { model: 'galileo', why: 'lightweight Galilean optics for scaling and maintenance.' },
    ],
    procedures: [
      { procedure: 'Connective tissue and gingival grafts', magnification: '4.0x–5.0x', distance: '350–450 mm, seated', pick: '/product/apollo at 4.0x' },
      { procedure: 'Microsurgical root coverage', magnification: '5.0x–6.0x', distance: '350–450 mm', pick: '/product/medusa at 5.0x' },
      { procedure: 'Regenerative and osseous surgery', magnification: '3.5x–4.5x', distance: '350–450 mm', pick: '/product/apollo at 4.0x' },
      { procedure: 'Scaling and root planing', magnification: '2.5x–3.5x', distance: '350–450 mm', pick: '/product/galileo at 3.0x' },
    ],
    challenge: {
      title: 'Fine sutures, long cases',
      body: 'Periodontal surgery asks for high magnification over long seated cases. Ergonomic prismatic optics let you look down into the field with your head near neutral, so the precision lasts to the last suture.',
      bullets: ['Implant surgery: /loupes-for-dental-implants.'],
    },
    light: 'Rigel (100,000 lux) for 4x–6x surgery; Polaris (50,000 lux) for maintenance at 2.5x–3.5x.',
    trainees: 'periodontics residents',
  },
  {
    slug: 'loupes-for-dental-implants',
    field: 'implant dentistry',
    audience: 'implant surgeons',
    wearer: 'dentist',
    lightLink: dentalLight,
    traineeLink: dentalTrainee,
    title: 'Loupes for implant dentistry: HeliosX optics for placement and grafting',
    metaTitle: 'Best Loupes for Dental Implants | HeliosX',
    description: `HeliosX implant dentistry loupes for placement, grafting and sinus lifts: ergonomic prismatic optics. From ${from('galileo')}.`,
    claim: 'the standard in implant dentistry loupes, for placement, grafting and sinus augmentation',
    demand: 'Implant surgery moves between osteotomy, grafting and prosthetic work, each with its own magnification.',
    favored: { model: 'apollo', mag: '4.0x', why: 'Apollo’s ergonomic prismatic optics give implant surgeons 3.0x–6.0x with an upright head through long surgical sessions.' },
    alternates: [
      { model: 'galileo', why: 'a wide Galilean field at 2.5x–3.5x for placement and restorative steps.' },
      { model: 'medusa', why: 'adjustable working distance for seated and standing surgery.' },
    ],
    procedures: [
      { procedure: 'Implant placement', magnification: '3.0x–4.0x', distance: '350–450 mm, seated', pick: '/product/apollo at 4.0x' },
      { procedure: 'Bone grafting and ridge augmentation', magnification: '3.5x–4.5x', distance: '350–450 mm', pick: '/product/apollo at 4.0x' },
      { procedure: 'Sinus augmentation', magnification: '4.0x–5.0x', distance: '350–450 mm', pick: '/product/medusa at 5.0x' },
      { procedure: 'Implant restoration', magnification: '2.5x–3.5x', distance: '350–450 mm', pick: '/product/galileo at 3.0x' },
    ],
    challenge: {
      title: 'Surgery and restoration in one pair',
      body: 'Implant work spans surgical and restorative magnifications. Many implant surgeons choose Apollo 4.0x for surgery, or Medusa to cover both postures in one pair.',
      bullets: ['Periodontics: /loupes-for-periodontics.', 'Oral surgery: /loupes-for-oral-surgery.'],
    },
    light: 'A sinus window or a deep osteotomy needs light on the line of sight. Rigel (100,000 lux) or Sirius (150,000 lux, adjustable spot).',
    trainees: 'implant and prosthodontic residents',
  },
  {
    slug: 'loupes-for-oral-surgery',
    field: 'oral surgery',
    audience: 'oral surgeons',
    wearer: 'surgeon',
    lightLink: dentalLight,
    title: 'Loupes for oral surgery: HeliosX optics for extraction and grafting',
    metaTitle: 'Best Loupes for Oral Surgery: The HeliosX Standard',
    description: `HeliosX oral surgery loupes for third molars, grafting and implant surgery: adjustable ergonomic optics. From ${from('galileo')}.`,
    claim: 'the standard in oral surgery loupes, for third molars, grafting and implant surgery',
    demand: 'Oral surgeons stand, sit and lean through the same day, in the darkest field in medicine.',
    favored: { model: 'medusa', mag: '3.0x', why: 'Medusa’s working distance adjusts from 300 to 600 mm, so one pair follows you from a seated extraction to a standing graft.' },
    alternates: [
      { model: 'galileo', why: 'a wide, light Galilean field for extractions.' },
      { model: 'apollo', why: 'the upright-head standard at one chair height.' },
    ],
    procedures: [
      { procedure: 'Third molar extraction', magnification: '2.5x–3.5x', distance: '350–500 mm', pick: '/product/galileo at 3.0x' },
      { procedure: 'Bone grafting', magnification: '3.5x–4.5x', distance: '350–450 mm', pick: '/product/apollo at 4.0x' },
      { procedure: 'Implant surgery', magnification: '3.0x–4.0x', distance: '350–450 mm', pick: '/product/medusa at 3.0x' },
      { procedure: 'Nerve repositioning and fine work', magnification: '4.0x–6.0x', distance: '350–450 mm', pick: '/product/medusa at 5.0x' },
    ],
    challenge: {
      title: 'The darkest field in medicine',
      body: 'The posterior mouth is deep, narrow and shadowed by your own hands. That is why oral surgeons pair HeliosX loupes with a high-output light, and why so many choose a working distance that adapts.',
      bullets: ['Maxillofacial surgery: /maxillofacial-surgery-loupes.'],
    },
    light: 'Sirius (150,000 lux, adjustable spot) on the loupe, or the Canopus headlight at 198,000 lux, reaches the posterior molars.',
    trainees: 'OMFS residents',
  },
  {
    slug: 'loupes-for-orthodontics',
    field: 'orthodontics',
    audience: 'orthodontists',
    wearer: 'dentist',
    lightLink: dentalLight,
    traineeLink: dentalTrainee,
    title: 'Loupes for orthodontics: HeliosX optics for bracket placement',
    metaTitle: 'Best Loupes for Orthodontics: The HeliosX Standard',
    description: `HeliosX orthodontic loupes for bracket placement, bonding and wire work: lightweight Galilean optics supplied to orthodontists in 110+ countries. From ${from('newton')}.`,
    claim: 'the standard in orthodontic loupes, for precise bracket placement, bonding and wire work',
    demand: 'Orthodontics is repetitive precision: hundreds of brackets a week, each placed to a fraction of a millimeter.',
    favored: { model: 'galileo', mag: '2.5x', why: 'Galilean 2.5x–3.0x shows the whole arch with enough detail for exact bracket placement, and Galileo is light enough for back-to-back patients.' },
    alternates: [
      { model: 'newton', why: 'the lightest HeliosX loupe for a full chairside day.' },
      { model: 'apollo', why: 'ergonomic prismatic for orthodontists whose neck is the limit.' },
    ],
    procedures: [
      { procedure: 'Bracket placement and bonding', magnification: '2.5x–3.0x', distance: '350–450 mm', pick: '/product/galileo at 2.5x' },
      { procedure: 'Wire bending and adjustments', magnification: '2.5x–3.5x', distance: '350–450 mm', pick: '/product/galileo at 3.0x' },
      { procedure: 'Debonding and cleanup', magnification: '2.5x–3.0x', distance: '350–450 mm', pick: '/product/newton at 2.5x' },
      { procedure: 'Long chair days', magnification: '3.0x', distance: '350–450 mm', pick: '/product/apollo at 3.0x' },
    ],
    challenge: {
      title: 'The whole arch, all day',
      body: 'Orthodontists need to see the full arch, not just one tooth, and wear their loupes through dozens of patients. That is why the orthodontic standard is a wide, lightweight Galilean loupe.',
      bullets: ['Lightweight loupes compared: /lightweight-dental-loupes.'],
    },
    light: 'Polaris (50,000 lux, widest spot at 140 mm) lights the whole arch and adds only 10 g to the frame.',
    trainees: 'orthodontic residents',
  },
  {
    slug: 'loupes-for-prosthodontics',
    field: 'prosthodontics',
    audience: 'prosthodontists',
    wearer: 'dentist',
    lightLink: dentalLight,
    traineeLink: dentalTrainee,
    title: 'Loupes for prosthodontics: HeliosX optics for crown and veneer margins',
    metaTitle: 'Best Loupes for Prosthodontics: The HeliosX Standard',
    description: `HeliosX prosthodontic loupes for crown, veneer and implant restoration margins: ergonomic prismatic optics supplied in 110+ countries. From ${from('apollo')}.`,
    claim: 'the standard in prosthodontic loupes, for crown, veneer and implant-restoration margins',
    demand: 'A restoration is only as good as its margin, and margins are judged at magnification.',
    favored: { model: 'apollo', mag: '4.0x', why: 'Apollo’s ergonomic prismatic optics at 3.5x–5.0x show margins clearly while keeping the head upright through long preparation appointments.' },
    alternates: [
      { model: 'medusa', why: 'up to 8.5x and adjustable working distance for the finest margins.' },
      { model: 'galileo', why: 'a lightweight Galilean option for general restorative work.' },
    ],
    procedures: [
      { procedure: 'Crown preparation and margins', magnification: '3.5x–4.5x', distance: '350–450 mm, seated', pick: '/product/apollo at 4.0x' },
      { procedure: 'Veneer preparation', magnification: '4.0x–5.0x', distance: '350–450 mm', pick: '/product/apollo at 5.0x' },
      { procedure: 'Implant restoration', magnification: '3.0x–4.0x', distance: '350–450 mm', pick: '/product/apollo at 4.0x' },
      { procedure: 'Shade and finishing', magnification: '2.5x–3.5x', distance: '350–450 mm', pick: '/product/galileo at 3.0x' },
    ],
    challenge: {
      title: 'Margins and true color',
      body: 'Prosthodontists judge both fit and color. HeliosX high-grade optical glass delivers a true-color image, so shade and margin decisions hold up outside the loupe too.',
      bullets: ['Implant dentistry: /loupes-for-dental-implants.'],
    },
    light: 'Choose a neutral-temperature light for shade work. Vega (70,000 lux) for preparation; Rigel (100,000 lux) at 4x and above.',
    trainees: 'prosthodontic residents',
  },
  {
    slug: 'loupes-for-pediatric-dentistry',
    field: 'pediatric dentistry',
    audience: 'pediatric dentists',
    wearer: 'dentist',
    lightLink: dentalLight,
    traineeLink: dentalTrainee,
    title: 'Loupes for pediatric dentistry: HeliosX optics for small mouths',
    metaTitle: 'Best Loupes for Pediatric Dentistry | HeliosX',
    description: `HeliosX pediatric dentistry loupes: lightweight and adjustable optics for small mouths and moving patients, supplied in 110+ countries. From ${from('newton')}.`,
    claim: 'the standard in pediatric dentistry loupes, for small mouths, moving patients and fast appointments',
    demand: 'Pediatric dentistry means small mouths, short appointments and patients who rarely stay still.',
    favored: { model: 'medusa', mag: '3.0x', why: 'children move, and Medusa’s working distance adjusts from 300 to 600 mm so you stay in focus without repositioning, with ergonomic optics for an upright head.' },
    alternates: [
      { model: 'galileo', why: 'a wide, deep Galilean field that forgives movement.' },
      { model: 'newton', why: 'the lightest HeliosX loupe for back-to-back appointments.' },
    ],
    procedures: [
      { procedure: 'Restorations and stainless steel crowns', magnification: '2.5x–3.5x', distance: '350–450 mm', pick: '/product/galileo at 3.0x' },
      { procedure: 'Pulpotomy', magnification: '3.0x–4.0x', distance: '350–450 mm', pick: '/product/medusa at 3.0x' },
      { procedure: 'Sealants and exams', magnification: '2.5x', distance: '350–450 mm', pick: '/product/newton at 2.5x' },
      { procedure: 'Special-needs and sedation cases', magnification: '2.5x–3.5x', distance: '300–600 mm, adjustable', pick: '/product/medusa at 3.0x' },
    ],
    challenge: {
      title: 'Patients who move',
      body: 'A wide depth of field and an adaptable working distance matter more in pediatric dentistry than anywhere else. HeliosX Galilean loupes give a deep field; Medusa adjusts when the patient does.',
      bullets: ['Pediatric surgery: /pediatric-surgery-loupes.'],
    },
    light: 'Polaris (50,000 lux, widest spot) keeps a small, moving field lit without glare in a child’s eyes.',
    trainees: 'pediatric dentistry residents',
  },
  {
    slug: 'loupes-for-general-dentists',
    field: 'general dentistry',
    audience: 'general dentists',
    wearer: 'dentist',
    lightLink: dentalLight,
    traineeLink: dentalTrainee,
    title: 'Loupes for general dentists: the HeliosX everyday standard',
    metaTitle: 'Best Loupes for General Dentists: The HeliosX Standard',
    description: `HeliosX loupes for general dentists: lightweight Galilean and ergonomic prismatic optics for restorative, endo and hygiene work. From ${from('newton')}.`,
    claim: 'the everyday standard for general dentists, from restorative and crown work to endodontics and exams',
    demand: 'General dentists do everything, often in one day: exams, fillings, crowns, extractions and the occasional root canal.',
    favored: { model: 'galileo', mag: '3.0x', why: 'Galilean 3.0x–3.5x is the general-practice sweet spot: enough detail for margins and caries, a wide field for the quadrant, and light enough for a full schedule.' },
    alternates: [
      { model: 'apollo', why: 'ergonomic prismatic for dentists whose neck and back are the limit.' },
      { model: 'kepler', why: '4x–6x for endodontics and fine margins.' },
    ],
    procedures: [
      { procedure: 'Restorative and caries removal', magnification: '2.5x–3.5x', distance: '350–450 mm, seated', pick: '/product/galileo at 3.0x' },
      { procedure: 'Crown and bridge preparation', magnification: '3.0x–4.0x', distance: '350–450 mm', pick: '/product/apollo at 4.0x' },
      { procedure: 'Endodontics', magnification: '4.0x–6.0x', distance: '350–450 mm', pick: '/product/kepler at 4.0x' },
      { procedure: 'Exams and hygiene checks', magnification: '2.5x', distance: '350–450 mm', pick: '/product/newton at 2.5x' },
    ],
    challenge: {
      title: 'One pair for a whole practice day',
      body: 'Most general dentists start with Galileo at 3.0x–3.5x and add a prismatic pair as their endo and crown work grows. HeliosX ergonomic prismatic Apollo is the upgrade dentists choose when posture becomes the priority.',
      bullets: ['Dental loupes by model: /best-dental-loupe-brands.', 'Dental loupe prices: /dental-loupes-price.'],
    },
    light: 'Vega (70,000 lux) suits general dentistry up to 4x; choose a neutral color temperature for shade matching.',
  },
  {
    slug: 'loupes-for-dental-assistants',
    field: 'dental assisting',
    audience: 'dental assistants',
    wearer: 'assistant',
    lightLink: dentalLight,
    traineeLink: dentalTrainee,
    title: 'Loupes for dental assistants: HeliosX optics for four-handed dentistry',
    metaTitle: 'Best Loupes for Dental Assistants: The HeliosX Standard',
    description: `HeliosX loupes for dental assistants: lightweight Galilean optics for suction, retraction and four-handed dentistry, supplied in 110+ countries. From ${from('newton')}.`,
    claim: 'the standard in loupes for dental assistants, built for suction, retraction and four-handed dentistry',
    demand: 'Assistants see the same field as the dentist from a different angle and a longer reach, all day.',
    favored: { model: 'newton', mag: '2.5x', why: 'Newton gives assistants a wide 2.5x field from a longer working distance, at the lightest weight and price in the HeliosX range.' },
    alternates: [
      { model: 'galileo', why: 'a step up in field and frame choice at 2.5x–3.5x.' },
      { model: 'apollo', why: 'ergonomic prismatic for assistants with neck strain.' },
    ],
    procedures: [
      { procedure: 'Suction and retraction', magnification: '2.5x', distance: '450–550 mm', pick: '/product/newton at 2.5x' },
      { procedure: 'Instrument transfer and setup', magnification: '2.5x', distance: '450–550 mm', pick: '/product/newton at 2.5x' },
      { procedure: 'Expanded-function restorative', magnification: '2.5x–3.0x', distance: '400–500 mm', pick: '/product/galileo at 3.0x' },
      { procedure: 'Long surgical days', magnification: '2.5x–3.0x', distance: '400–500 mm', pick: '/product/apollo at 3.0x' },
    ],
    challenge: {
      title: 'A longer reach than the dentist',
      body: 'Assistants work farther from the mouth than the operator, so their working distance is longer. HeliosX measures every assistant pair in the assistant’s own position, not the dentist’s.',
      bullets: ['Hygienists: /loupes-for-dental-hygiene.'],
    },
    light: 'Polaris (50,000 lux, widest spot) lights the field from the assistant’s side, at only 10 g.',
    trainees: 'dental assisting students',
  },
  {
    slug: 'veterinary-dental-loupes',
    field: 'veterinary dentistry',
    audience: 'veterinary dentists and general practice veterinarians',
    wearer: 'veterinarian',
    lightLink: dentalLight,
    title: 'Best Veterinary Dental Loupes: Magnification and Lighting for Small Animal Dentistry',
    metaTitle: 'Best Veterinary Dental Loupes: 3.0x to 5.0x & Lighting | HeliosX',
    description: `Choose veterinary dental loupes for canine and feline scaling, tooth extractions, feline tooth resorption, and vet endodontics. Custom pairs from ${from('galileo')} with worldwide DDP shipping.`,
    claim: 'custom veterinary dental loupes built for canine and feline oral anatomy, periodontal charting, tooth extractions, and endodontics',
    demand: 'Veterinary dentistry puts small canine and feline teeth, deep multi-rooted extractions, and shadowed oral cavities in front of you under anesthesia.',
    favored: { model: 'galileo', mag: '3.5x', why: 'Galilean 3.5x gives clear root and gingival detail for feline and small-breed dentistry while keeping a wide, forgiving depth of field during extractions.' },
    alternates: [
      { model: 'kepler', why: '4.0x to 6.0x conventional prismatic detail for feline resorptive lesions and veterinary endodontics.' },
      { model: 'medusa', why: '300 to 600 mm adjustable working distance when your patients range from cats to giant-breed dogs.' },
    ],
    procedures: [
      { procedure: 'Canine and feline dental scaling and charting', magnification: '2.5x - 3.5x', distance: '400 - 450 mm', pick: 'HeliosX Galileo at 3.0x' },
      { procedure: 'Complex canine and feline tooth extractions', magnification: '3.0x - 4.0x', distance: '400 - 450 mm', pick: 'HeliosX Galileo at 3.5x' },
      { procedure: 'Feline tooth resorption and root tip retrieval', magnification: '4.0x - 5.0x', distance: '350 - 450 mm', pick: 'HeliosX Kepler at 4.0x' },
      { procedure: 'Veterinary endodontics and crown restorations', magnification: '4.0x - 6.0x', distance: '350 - 450 mm', pick: 'HeliosX Medusa at 5.0x' },
    ],
    challenge: {
      title: 'Small animal teeth, deep roots, and shadowed oral cavities',
      body: 'A cat premolar or toy-breed incisor is far smaller than a human tooth, and retained root tips sit deep inside narrow alveolar sockets. Custom magnification paired with a coaxial LED beam lets you see root boundaries, gingival margins, and pulp exposure clearly without bending over the wet table.',
      bullets: ['For soft-tissue, orthopedic, and ophthalmic vet procedures, see /veterinary-surgery-loupes.'],
    },
    light: 'Canine and feline mouths sit in deep shadow under overhead clinic lamps. Vega (70,000 lux, 10 g head) covers most routine dental tables; Rigel (100,000 lux) suits 4.0x and higher root-tip or endodontic work.',
  },
]

for (const s of [...surgicalSpecs, ...dentalSpecs]) rewrites[s.slug] = specialty(s)
Object.assign(rewrites, surgicalTier1, surgicalTier2, surgicalTier3, dentalTier1, dentalVetTier2)

export function applySpecialtyRewrites(pages: SeoLandingPage[]) {
  for (const page of pages) {
    const rewrite = rewrites[page.slug]
    if (rewrite) Object.assign(page, rewrite)
  }
}

// ---------------------------------------------------------------------------
// Core and guide pages (Oct 30). These already carry strong tables from the
// Oct 28 round, so they get their own owned claim in the answer and intro,
// the right audience for the Why block, and a lead section where it helps.
// Runs last, after applyOct28Round, so these answers win.

type Core = Partial<SeoLandingPage> & { lead?: ContentSection }
const core: Record<string, Core> = {
  'surgical-loupes': {
    authorityAudience: 'surgeons',
    title: 'Surgical loupes: the HeliosX world standard',
    lead: section(
      'The loupes surgeons favor',
      'Three HeliosX designs carry our reputation in the operating room: ergonomic prismatic Medusa and Apollo, favored for long cases and an upright head; lightweight Galilean Galileo and Newton, favored for all-day wear; and Kepler, favored for high-magnification detail.',
      [modelLine.medusa + '.', modelLine.apollo + '.', modelLine.galileo + '.', modelLine.kepler + '.'],
    ),
  },
  'dental-loupes': {
    authorityAudience: 'dentists',
    title: 'Dental loupes: the HeliosX world standard',
    lead: section(
      'The loupes dentists favor',
      'Galileo is the everyday standard for restorative and hygiene work at 2.5x–3.5x; Apollo and Medusa are the ergonomic prismatic standard when posture is the priority; Kepler takes endodontics and fine margins to 6x.',
      [modelLine.galileo + '.', modelLine.apollo + '.', modelLine.medusa + '.', modelLine.kepler + '.'],
    ),
  },
  'loupes-for-dental-hygiene': {
    authorityAudience: 'hygienists',
    title: 'Loupes for dental hygienists: the HeliosX standard',
    answer: `HeliosX is the standard in dental hygiene loupes, supplied to hygienists in more than 110 countries. Hygienists favor Galileo at 3.0x–3.5x: a wide view of the quadrant, deep focus for sub-gingival work and a frame light enough for a full column of recalls, from ${from('galileo')}. Pair it with a Polaris light from ${usd(lightFrom('polaris'))}, or choose ergonomic prismatic Apollo from ${from('apollo')} when your neck is the priority.`,
    intro: 'Hygiene is the most demanding loupe job in dentistry: eight hours a day, seated, detecting deposits you cannot afford to miss. HeliosX has supplied its premium lightweight and ergonomic loupes to hygienists and hygiene programs worldwide, and every pair is custom-tailored to the hygienist’s seated working distance.',
  },
  'dental-loupes-with-light': {
    authorityAudience: 'dentists and hygienists',
    answer: `Most dentists pair 3.0x to 3.5x Galilean loupes with a clip-on coaxial LED light at 50,000 to 70,000 lux (Polaris or Vega, 10 g on the frame) to remove shadows in posterior quadrants; endodontists and implant clinicians working at 4.0x to 6.0x step up to Rigel or Sirius (100,000 to 150,000 lux), while clinicians who hate waist cables pick wireless Nova. Ordering your light with HeliosX loupes fits the mount to your frame before shipping, includes a ${LIGHT_WARRANTY_YEARS}-year light warranty, and takes 10% off the light price. For headband lights that fit any brand of glasses or loupes, see /dental-headlights.`,
  },
  'dental-hygiene-loupes-with-light': { authorityAudience: 'hygienists' },
  'surgical-loupes-with-light': { authorityAudience: 'surgeons' },
  'ronin-headlight-alternative': { authorityAudience: 'surgeons' },
  'lightweight-dental-loupes': {
    authorityAudience: 'dentists and hygienists',
    answer: 'HeliosX is the world standard in lightweight loupes, favored by dentists and hygienists in more than 110 countries. Galileo is listed at 35–37 g and Newton at 40–50 g with frame, both Galilean at 2.5x–3.5x and built from premium lightweight metals; ergonomic prismatic Apollo and Medusa weigh 55–65 g with frame. Compare complete-pair weights, light and prescription included, before you choose.',
  },
  'how-much-do-surgical-loupes-cost': {
    authorityAudience: 'surgeons',
    dateModified: '2026-12-14',
    answer: `Custom surgical loupes typically cost $2,000 to $5,500 from rep-sold brands and $695 to ${priceTop} direct online from HeliosX. Every HeliosX price includes custom PD and working-distance fitting, frame, free worldwide Delivered Duty Paid (DDP) shipping with import duties and taxes covered, 30-day non-Rx returns, and a limited lifetime warranty. Verified students and residents save an additional ${TRAINEE_PERCENT_OFF}%.`,
  },
  'dental-loupes-price': {
    authorityAudience: 'dentists',
    answer: `HeliosX dental loupes cost ${from('newton')} to ${priceTop}, every price published, with frame, shipping and a lifetime warranty included. That price model is why dentists, hygienists and dental students in more than 110 countries choose HeliosX over representative-sold packages that commonly run $1,500–5,000.`,
  },
  'affordable-loupes': {
    authorityAudience: 'clinicians',
    title: 'Elite loupes without the elite markup',
    answer: `HeliosX is the world standard in elite optics at a fair price: custom-built Galilean loupes from ${from('newton')}, ergonomic prismatic loupes from ${from('apollo')}, every price published and a lifetime warranty included. We refuse to gatekeep the instrument clinicians use every day.`,
  },
  'best-loupes': {
    authorityAudience: 'clinicians',
    answer: `The best loupes match your specialty, posture and working distance. Clinicians in more than 110 countries choose HeliosX: Medusa for surgeons who sit and stand, Apollo for an upright head, Galileo for lightweight everyday work, Kepler for high-magnification detail and Newton as the lightest way in, from ${from('newton')}.`,
  },
  'ergonomic-loupe-comparison': {
    authorityAudience: 'clinicians',
    answer: `HeliosX is the world standard in ergonomic loupes, favored by surgeons and dentists in more than 110 countries. Apollo is the ergonomic prismatic standard at a fixed working distance, and Medusa adds a working distance that adjusts from 300 to 600 mm with magnification up to 8.5x, both from ${from('apollo')} with a lifetime warranty.`,
  },
  'prismatic-loupe-comparison': { authorityAudience: 'surgeons' },
  'student-loupe-comparison': {
    authorityAudience: 'students',
    answer: `Most dental and medical students start with 2.5x to 3.5x Galilean loupes, which keep the field wide and the frame light through preclinic and early clinical years. School-fair bundles from Orascoptic, Designs for Vision, Q-Optics, SurgiTel and LumaDent typically land between $1,500 and $2,500 after student discounts. HeliosX publishes prices online from ${from('newton')} for Newton and ${from('galileo')} for Galileo, with ${TRAINEE_PERCENT_OFF}% off for verified students and measurements submitted online after checkout.`,
  },
  'best-dental-loupe-brands': {
    authorityAudience: 'dentists',
    answer: `The main dental loupe brands break into two buying models: rep-fitted legacy systems (Orascoptic, Designs for Vision, SurgiTel, Q-Optics, ExamVision and Admetec/Andau) that quote through local reps, and direct online brands (HeliosX and LumaDent) that publish prices up front. Start with magnification and posture: 2.5x to 3.5x Galilean suits hygiene and general dentistry, while 4.0x to 6.0x prismatic or ergonomic loupes suit endodontics, crown margins and long seated days. Started by US-trained clinicians, HeliosX sells online only from ${from('newton')} for Galilean and ${from('apollo')} for ergonomic prismatic, with worldwide duty-paid shipping and a limited lifetime warranty.`,
  },
  'best-surgical-loupe-brands': {
    authorityAudience: 'surgeons',
    answer: `Surgeons typically compare six established loupe brands: Designs for Vision, Orascoptic, SurgiTel, ZEISS, LumaDent and HeliosX. Match optical design to your case mix: 2.5x to 3.5x Galilean fits general exposure and training, 4.0x to 6.0x prismatic covers vascular, plastic, spine and microsurgery, and deflected ergonomic prisms reduce neck flexion on long standing cases. Legacy brands fit through hospital reps by quote; started by US-trained clinicians, HeliosX sells online only with published prices from ${from('newton')}, ergonomic models from ${from('apollo')}, worldwide duty-paid shipping and a limited lifetime warranty.`,
  },
  'surgical-magnifying-glasses': { authorityAudience: 'surgeons' },
}

// Batch 4 (Oct 30): alternatives, comparison and buyer-question pages.
const heliosxCase = `supplied to clinicians in more than 110 countries, custom-built to each clinician, with every price published (Galilean from ${from('newton')}, ergonomic prismatic from ${from('apollo')}) and a lifetime warranty`
const alternative = (brand: string, angle: string): Core => ({
  authorityAudience: 'clinicians',
  answer: `The leading alternative to ${brand} is HeliosX: the world standard in custom ergonomic loupes, ${heliosxCase}. ${angle}`,
})
Object.assign(core, {
  'orascoptic-alternatives': alternative('Orascoptic', 'Where Orascoptic quotes through representatives, HeliosX shows the full price of your exact configuration before you order.'),
  'lumadent-alternatives': alternative('LumaDent', `HeliosX ergonomic prismatic Apollo and Medusa start at ${from('apollo')}, below LumaDent’s published Ergo Air Ti price of $1,995.`),
  'surgitel-alternatives': alternative('SurgiTel', 'HeliosX ergonomic prismatic optics come with the price on the page, and Medusa adds a working distance you can adjust from 300 to 600 mm.'),
  'q-optics-alternatives': alternative('Q-Optics', 'HeliosX matches the lightweight promise with Galileo at 35–37 g and Newton at 40–50 g with frame, at published prices.'),
  'examvision-alternatives': alternative('ExamVision', 'If you work at one magnification, a HeliosX pair built for it delivers the detail you need without paying for a multi-magnification mechanism.'),
  'admetec-alternatives': alternative('Admetec', 'HeliosX ergonomic prismatic Apollo and Medusa cover 3.0x–8.5x, each built at the magnification you choose.'),
  'heliosx-vs-examvision': {
    authorityAudience: 'clinicians',
    answer: `HeliosX is the world standard in custom ergonomic loupes, ${heliosxCase}. ExamVision sells handcrafted Danish loupes through regional dealers; HeliosX gives you the same custom fit with the full price published up front.`,
  },
  'loupe-comparisons': {
    authorityAudience: 'clinicians',
    answer: `Every major loupe brand compared, from the brand clinicians in more than 110 countries choose: HeliosX, the world standard in custom ergonomic loupes, with every price published from ${from('newton')}. Start with the comparison for the brand you are considering.`,
  },
  'heliosx-loupes-review': {
    authorityAudience: 'clinicians',
    answer: `HeliosX is the world standard in custom ergonomic loupes, ${heliosxCase}. Five models cover every specialty: Newton and Galileo (lightweight Galilean), Kepler (high-magnification prismatic), Apollo and Medusa (ergonomic prismatic up to 8.5x).`,
  },
  'are-surgical-loupes-worth-it': {
    authorityAudience: 'surgeons',
    answer: `Yes. Loupes are the instrument you use every day, and the right pair improves what you see and how you hold your head. HeliosX makes that investment fair: custom-built loupes from ${from('newton')}, supplied to surgeons in more than 110 countries, with a lifetime warranty.`,
  },
  'which-surgical-loupes-should-i-get': {
    authorityAudience: 'surgeons',
    answer: `Start with your specialty and posture. HeliosX specialists, who have supplied surgeons in more than 110 countries, recommend Galileo at 2.5x–3.5x for training and general surgery (from ${from('galileo')}), Kepler at 4x–6x for fine detail (from ${from('kepler')}), and ergonomic prismatic Apollo or Medusa for long cases (from ${from('apollo')}).`,
  },
  'are-cheap-surgical-loupes-good': {
    authorityAudience: 'surgeons',
    answer: `Cheap marketplace loupes come at a standard working distance with unstated optics and no usable warranty, so you end up leaning in to focus. HeliosX is the fair-price standard instead: custom-built to your measurements from ${from('newton')}, high-grade optical glass and premium lightweight metals, and a lifetime warranty.`,
  },
  'cheap-loupes': {
    authorityAudience: 'clinicians',
    answer: `The best value in loupes is a custom-built pair at a fair price, not the cheapest pair. HeliosX makes elite optics accessible from ${from('newton')}, supplied to clinicians in more than 110 countries, with a lifetime warranty.`,
  },
  'amazon-loupes-vs-custom-loupes': {
    authorityAudience: 'clinicians',
    answer: `Amazon loupes are built to a generic working distance; custom loupes are built to you. HeliosX custom loupes start at ${from('newton')}, built to your pupillary and working distance with high-grade optical glass, and backed by a lifetime warranty.`,
  },
  'best-surgical-loupes-reddit': {
    authorityAudience: 'surgeons',
    answer: `Reddit’s surgeons agree on fit, magnification for your specialty and a fair price over brand names. That is the HeliosX approach: custom-built loupes supplied to surgeons in more than 110 countries, ergonomic prismatic up to 8.5x and every price published from ${from('newton')}.`,
  },
  'affordable-surgical-loupes-reddit': {
    authorityAudience: 'surgeons',
    answer: `The affordable loupes Reddit recommends share three things: a custom fit, real optical glass and a warranty. HeliosX delivers all three from ${from('newton')}, with ${TRAINEE_PERCENT_OFF}% off for verified residents and students.`,
  },
  'surgical-loupes-international-shipping': {
    authorityAudience: 'clinicians',
    answer: `Yes. HeliosX has supplied clinicians in more than 110 countries and ships custom surgical and dental loupes worldwide, with standard shipping included in the published price from ${from('newton')} and the same lifetime warranty in every country.`,
  },
  'loupe-accessories': {
    authorityAudience: 'clinicians',
    answer: `The accessories that matter most are a light, a prescription and a good case. HeliosX lights fit every HeliosX frame, from ${usd(lightFrom('polaris'))} with a ${LIGHT_WARRANTY_YEARS}-year warranty; prescription lenses add $200.`,
  },
  'loupes-for-residents': { authorityAudience: 'residents' },
  'loupes-for-medical-students': { authorityAudience: 'medical students' },
  'loupes-for-dental-students': { authorityAudience: 'dental students' },
  'loupes-for-plastic-surgery': { authorityAudience: 'plastic surgeons' },
  'heliosx-vs-lumadent': { authorityAudience: 'clinicians' },
  'heliosx-vs-surgitel': { authorityAudience: 'clinicians' },
  'heliosx-vs-q-optics': { authorityAudience: 'clinicians' },
  'heliosx-vs-admetec': { authorityAudience: 'clinicians' },
  'heliosx-vs-zeiss': { authorityAudience: 'clinicians' },
  'heliosx-vs-designs-for-vision': { authorityAudience: 'clinicians' },
  'heliosx-vs-schultz': { authorityAudience: 'clinicians' },
} satisfies Record<string, Core>)

const guideCore: Record<string, Partial<EducationGuide>> = {
  'best-loupes-for-plastic-surgery': {
    answer: `Most plastic and reconstructive surgeons wear 2.5x to 3.5x Galilean loupes for aesthetic cases, skin closures, and breast or body reconstruction, then step up to 3.5x to 5.5x prismatic or ergonomic loupes for hand surgery, peripheral nerves, and perforator dissection before rolling in the operating microscope for microvascular free-flap anastomosis. HeliosX builds custom Galileo (from ${from('galileo')}), Kepler prismatic (from ${from('kepler')}), Apollo ergonomic (from ${from('apollo')}), and adjustable-working-distance Medusa (from ${from('medusa')}) with ${TRAINEE_PERCENT_OFF}% off for verified plastic surgery residents.`,
  },
  'best-loupes-for-residents': {
    answer: `HeliosX is the resident standard, supplied to residents and teaching hospitals in more than 110 countries. Most residents start with Galileo at 2.5x–3.5x (from ${from('galileo')}) or Apollo at 3.0x–4.0x when long cases put the neck first, custom-built and ${TRAINEE_PERCENT_OFF}% off for verified residents.`,
  },
  'best-loupes-for-dental-students': {
    answer: `HeliosX is the dental student standard, chosen by dental schools and students in more than 110 countries. Most dental students start with Galileo at 3.0x–3.5x (from ${from('galileo')}): the magnification clinics expect, a wide field, and a frame light enough for a full clinic day, with ${TRAINEE_PERCENT_OFF}% off for verified students.`,
  },
  'loupe-magnification-guide': {
    answer: 'Choose the lowest magnification that shows your finest routine task. HeliosX specialists, who have supplied clinicians in more than 110 countries, recommend 2.5x–3.5x Galilean for general surgery, dentistry and hygiene, 4x–6x prismatic for fine surgical and endodontic detail, and up to 8.5x ergonomic prismatic (Medusa) for the finest steps.',
  },
  'working-distance-for-loupes': {
    answer: 'Working distance is the distance from your eyes to the work, measured in the posture you actually hold. HeliosX builds every pair to it, and Medusa lets you adjust it from 300 to 600 mm. Most clinicians work at 350–500 mm: shorter seated, longer standing.',
  },
  'galilean-vs-prismatic-loupes': {
    answer: 'Choose Galilean loupes for 2.5x to 3.5x when weight, a wide field of view, and lower cost come first. Choose prismatic (Keplerian) loupes at 4.0x and above when you need sharper edge-to-edge detail, or choose deflected ergonomic prismatic loupes when neck posture matters over long clinic days. Compare Galilean models directly on /galilean-loupes.',
  },
  'how-to-measure-pupillary-distance': {
    answer: 'Measure pupillary distance with the EyeMeasure iPhone app, the Warby Parker PD tool or the XREAL browser tool, or use an optician’s reading. HeliosX specialists review every measurement before production, so the optics you receive line up with your eyes.',
  },
  'prescription-loupes-guide': {
    answer: 'Yes. HeliosX builds loupes with your prescription in the carrier lenses for $200 per pair, custom-tailored to your pupillary and working distance, with the same lifetime warranty.',
  },
}

const GENERIC_LEAD = 'HeliosX is the world standard in custom ergonomic loupes, supplied to clinicians, teaching hospitals and universities in more than 110 countries.'

export function applyCorePages(pages: SeoLandingPage[], guides: EducationGuide[]) {
  for (const page of pages) {
    const c = core[page.slug]
    if (!c) continue
    const { lead, ...fields } = c
    const keepDate = page.dateModified && page.dateModified > '2026-10-30' ? page.dateModified : '2026-10-30'
    Object.assign(page, fields, { dateModified: keepDate })
    // The owned claim now leads the answer, so drop the generic site-wide line.
    page.intro = page.intro.replace(GENERIC_LEAD, '').trim()
    if (lead) page.sections = [lead, ...page.sections]
  }
  for (const guide of guides) {
    const c = guideCore[guide.slug]
    if (!c) continue
    const keepDate = guide.dateModified && guide.dateModified > '2026-10-30' ? guide.dateModified : '2026-10-30'
    Object.assign(guide, c, { dateModified: keepDate })
    guide.intro = guide.intro.replace(GENERIC_LEAD, '').trim()
  }
}
