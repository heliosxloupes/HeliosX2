import {
  DATE_MODIFIED,
  LIGHT_BUNDLE_PERCENT_OFF,
  LIGHT_WARRANTY_YEARS,
  MODEL_ROWS,
  PRESCRIPTION_PRICE,
  TRAINEE_PERCENT_OFF,
  faq,
  from,
  lightBundledStart,
  lightStart,
  luxText,
  priceAt,
  priceRange,
  section,
  usd,
  type SpecialtyRewrite,
} from './shared'

export const surgicalTier1: Record<string, SpecialtyRewrite> = {
  'cardiac-surgery-loupes': {
    title: "Best Cardiac Surgery Loupes: A Surgeon's Complete Guide for 2027",
    metaTitle: "Best Cardiac Surgery Loupes: Surgeon's Guide for 2027",
    description: `Cardiac surgeon guide to 3.5x and 4.0x loupes for CABG anastomosis, valve repair, conduit harvest, sternotomy lighting, standing posture, and live pricing.`,
    heroKicker: 'Cardiac surgery loupes',
    compact: true,
    authorityAudience: 'cardiac surgeons',
    answer: `Most adult cardiac surgeons operate in 3.5x to 4.5x prismatic loupes for coronary artery bypass grafting, mitral and aortic valve repair, and aortic root work, stepping to 2.5x or 3.0x only for saphenous vein or radial conduit harvest and climbing to 4.5x or 5.0x for neonatal congenital cases. Moving from 3.5x Galilean to 4.0x prismatic sharpens 7-0 and 8-0 polypropylene placement on a 1.5 mm LAD while narrowing the field to 60 to 80 mm and trimming depth of field to 80 to 110 mm. HeliosX builds custom cardiac optics at published direct prices: Kepler conventional prismatic from ${from('kepler')}, Apollo ergonomic prismatic from ${from('apollo')}, and Medusa adjustable working distance ergonomic prismatic (3.0x to 8.5x, 300 to 600 mm range) from ${from('medusa')}, with ${TRAINEE_PERCENT_OFF}% off for verified cardiothoracic residents and fellows, worldwide duty-paid shipping, and a limited lifetime warranty.`,
    intro: 'Cardiac surgery demands sustained optical clarity across four to eight hours standing at the table. During a single CABG and valve case, you move from chest opening and internal mammary artery takedown to fine 8-0 coronary anastomosis deep in the pericardial well. Small errors in optical design, standing working distance, or battery planning turn into neck spasms and mid-case lighting swaps.',
    why: {
      title: 'Two optical mistakes cardiac surgeons regret most',
      body: [
        'Buying a 3.5x Galilean loupe for adult coronary anastomosis is the first mistake. Galilean barrels weigh only 35 to 50 g and feel effortless during sternotomy and vein harvest, yet peripheral edge clarity falls off once you sew 7-0 or 8-0 suture onto a distal obtuse marginal vessel. Prismatic optics hold edge-to-edge sharpness inside the mediastinum where lighting and contrast drop.',
        'Ordering a fixed working distance measured while leaning over a mannequin is the second mistake. Your eyes sit roughly 450 to 520 mm from the pericardial cradle when you stand upright in OR clogs, then drop closer during radial harvest or pediatric cases. A 50 mm distance mismatch forces you to hunch forward all afternoon, loading your cervical spine.',
      ],
    },
    specTable: {
      title: 'HeliosX cardiac surgery loupes: optical specs and published prices',
      lead: `Every HeliosX pair is built to your pupillary and working distance after checkout. Prices are in USD and include frame, worldwide duty-paid shipping, and a limited lifetime warranty. Built-in prescription lenses add ${usd(PRESCRIPTION_PRICE)}; verified residents and fellows receive ${TRAINEE_PERCENT_OFF}% off.`,
      columns: ['Model', 'Optics', 'Magnification', 'Field of view', 'Depth of field', 'Weight', 'Working distance', 'Price'],
      rows: [
        MODEL_ROWS.galileo(),
        MODEL_ROWS.kepler(),
        MODEL_ROWS.apollo(),
        MODEL_ROWS.medusa(),
        ['Rep-sold cardiac brands (typical quote)', 'Prismatic / Ergo', '3.5x - 5.5x', '55 - 85 mm', '60 - 100 mm', '55 - 95 g', 'Fixed per pair', '$3,000 - $5,200'],
      ],
      note: 'Medusa 3.0x and 4.0x give an 80 mm field and 110 mm depth of field at 56 g; 5.0x and 6.0x give a 75 mm field and 70 mm depth at 58 g; 8.0x and 8.5x give a 50 mm field and 40 mm depth at 65 g.',
    },
    quickPicks: {
      title: 'Match your cardiac case mix to a setup',
      rows: [
        {
          task: 'Adult CABG and valve surgeon moving between harvest, IMA takedown, and deep anastomoses',
          picks: [
            { label: 'Medusa 4.0x', href: '/product/medusa' },
            { label: 'Sirius 150k lux (10-hr pack)', href: '/product/lights' },
          ],
        },
        {
          task: 'Steady standing table height on long valve and aortic lists, neck comfort first',
          picks: [
            { label: 'Apollo 4.0x', href: '/product/apollo' },
            { label: 'Rigel 100k lux (10-hr pack)', href: '/product/lights' },
          ],
        },
        {
          task: 'Congenital or pediatric cardiac surgery needing crisp 5.0x detail on neonatal vessels',
          picks: [
            { label: 'Kepler 5.0x', href: '/product/kepler' },
            { label: 'Medusa 5.0x', href: '/product/medusa' },
          ],
        },
        {
          task: 'CT fellow or first assistant handling sternotomy closure, saphenous vein, and radial harvest',
          picks: [
            { label: 'Galileo 3.0x - 3.5x', href: '/product/galileo' },
            { label: 'Kepler 4.0x', href: '/product/kepler' },
          ],
        },
        {
          task: 'Already own cardiac loupes and need high-output mediastinal light without a waist cable',
          picks: [{ label: 'Canopus XL / Arcturus headlight', href: '/product/lights' }],
        },
      ],
    },
    tips: {
      title: 'Six checks before ordering cardiac surgery loupes',
      items: [
        {
          title: 'Match magnification to your smallest routine target',
          body: 'Adult CABG attendings usually settle at 3.5x or 4.0x prismatic. Higher power magnifies cardiac motion and tightens depth of field, so step to 4.5x or 5.0x only if you routinely sew sub-1.5 mm distal coronaries or pediatric shunts.',
        },
        {
          title: 'Measure standing in your actual OR clogs',
          body: 'Stand tall at your preferred table height with shoulders relaxed and measure from your bridge to the heart depth inside a sternotomy. Measuring while slumped locks that bad posture into your barrels for years.',
        },
        {
          title: 'Skip 2-hour wireless batteries for pump cases',
          body: 'Once scrubbed into a five-hour redo valve or multivessel CABG, you cannot touch your frame to swap a dead cell. A corded 10-hour belt pack under your sterile gown runs past skin closure without asking a circulator to reach near your face.',
        },
        {
          title: 'Demand a tight, bright spot for the posterior pericardium',
          body: 'Overhead OR lamps wash out the sternal edges while leaving the mitral annulus and circumflex territory shadowed. Aim for 100,000 to 150,000 lux with a 95 mm or adjustable spot.',
        },
        {
          title: 'Think through weight distribution over six hours',
          body: 'Heavy conventional prismatic barrels pull forward on the nasal bridge by hour three. Pair lightweight ergonomic TTL frames (55 to 65 g on Apollo and Medusa) with a rear retention strap so weight balances behind your ears.',
        },
        {
          title: 'Account for dry OR air if you wear corrective lenses',
          body: `Cold operating room airflow dries contact lenses during long cardiopulmonary bypass runs. Built-in carrier prescription lenses (${usd(PRESCRIPTION_PRICE)}) hold astigmatism sharp through eight-hour lists.`,
        },
      ],
    },
    procedureRows: [
      { procedure: 'CABG coronary anastomosis (LAD, OM, PDA)', magnification: '3.5x - 4.5x', distance: '430 - 500 mm, standing', pick: 'HeliosX Medusa 4.0x or HeliosX Apollo 4.0x' },
      { procedure: 'Mitral and aortic valve repair / replacement', magnification: '3.0x - 4.0x', distance: '450 - 520 mm, standing', pick: 'HeliosX Apollo 4.0x with Sirius light' },
      { procedure: 'Aortic root, arch, and dissection repair', magnification: '3.0x - 4.0x', distance: '450 - 530 mm, standing', pick: 'HeliosX Medusa 4.0x' },
      { procedure: 'Saphenous vein, radial artery, and IMA harvest', magnification: '2.5x - 3.5x', distance: '400 - 500 mm, standing', pick: 'HeliosX Galileo 3.0x or HeliosX Medusa 3.0x' },
      { procedure: 'Congenital and neonatal cardiac repair', magnification: '4.0x - 5.5x', distance: '380 - 450 mm, standing', pick: 'HeliosX Kepler 5.0x or HeliosX Medusa 5.0x' },
    ],
    competitorName: 'Rep-sold cardiac brands (Designs for Vision, Orascoptic, ZEISS, SurgiTel)',
    comparisonRows: [
      {
        feature: 'Published prismatic pricing',
        heliosx: `${priceRange('kepler')} (Kepler); ${priceRange('apollo')} (Apollo); ${priceRange('medusa')} (Medusa)`,
        other: 'Quote only; typically $3,000 - $5,200 for loupes alone, $4,000 - $6,400 with headlight',
      },
      {
        feature: 'Working distance flexibility',
        heliosx: 'Medusa adjusts 300 - 600 mm across harvest, sternotomy, and deep valve work',
        other: 'Fixed to one working distance per pair',
      },
      {
        feature: 'All-case OR battery runtime',
        heliosx: `Corded Rigel (${luxText('rigel')}) and Sirius (${luxText('sirius')}) with 10-hr extended packs from ${lightStart('rigel')}`,
        other: 'Brand-matched LED packs and fiberoptic systems typically $1,100 - $2,200+',
      },
      {
        feature: 'Frame weight on long cases',
        heliosx: '35 - 37 g Galilean; 55 - 65 g ergonomic prismatic; 68 - 85 g Kepler',
        other: '55 - 95 g depending on titanium frame vs headband mount',
      },
      {
        feature: 'Trainee pricing',
        heliosx: `${TRAINEE_PERCENT_OFF}% off published prices for verified CT residents and fellows`,
        other: 'Varies by local rep and fellowship program contract',
      },
      {
        feature: 'Warranty and returns',
        heliosx: `Limited lifetime warranty on loupes; ${LIGHT_WARRANTY_YEARS}-yr light warranty; 30-day free returns on non-Rx`,
        other: 'Varies by brand (typically 1 - 5 yrs on lights, limited frame coverage)',
      },
    ],
    proofPoints: [
      'Published optical specs by magnification: field width, depth, and weight.',
      `Prismatic models from ${from('kepler')}, ${TRAINEE_PERCENT_OFF}% off for CT residents and fellows.`,
      'Built to your standing posture, duty-paid worldwide shipping, lifetime warranty.',
    ],
    sections: [
      section(
        '3.5x vs 4.0x vs 4.5x for coronary anastomosis and valve surgery',
        'Cardiac attendings debate 3.5x versus 4.5x on almost every service. Pick the lowest power that cleanly separates intima from adventitia on a calcified 1.5 mm coronary artery without fighting respiratory or cardiac motion. At 3.5x Galilean (Galileo at 37 g), you keep a wide 110 mm field and 200 mm depth of field that works well for conduit harvest, cannulation, and sternal closure. Stepping to 4.0x prismatic (Kepler at 68 g, Apollo at 56 g, or Medusa at 56 g) flattens distortion across the entire lens so 7-0 and 8-0 bites stay crisp. Pushing past 5.0x narrows the field to 50 to 75 mm and magnifies subtle head sway, which makes sense mainly for congenital neonatal work.',
        [
          '2.5x to 3.5x Galilean: Wide anatomical context for saphenous vein harvest, chest closure, and junior fellowship training.',
          '4.0x prismatic: Everyday sweet spot for adult CABG anastomoses, mitral valve repair, and aortic root work (80 mm field and 110 mm depth on Medusa 4.0x).',
          '5.0x prismatic: Reserved for tiny distal targets, pediatric shunts, and congenital arch reconstruction.',
          'Peripheral arterial and carotid cases have different posture and magnification demands: /vascular-surgery-loupes.',
        ],
      ),
      section(
        'Standing posture and neck injuries in cardiothoracic surgery',
        'Standing over a median sternotomy for five or six hours with conventional downward-angled barrels puts heavy compressive load on the cervical spine. In a 2024 national survey of North American cardiothoracic surgeons in The Journal of Thoracic and Cardiovascular Surgery (Mathey-Andrews et al., PMID 37659461), 64% reported occupational musculoskeletal injuries, with cervical spine injuries leading at 35% and lumbar injuries at 30%. Cardiac surgeons faced significantly higher injury odds than thoracic surgeons, roughly 30% of injured respondents missed work, 20% needed surgery or narcotics, and 90% said their institutions lacked adequate ergonomic training. Deflected ergonomic prisms reduce forward neck flexion during downward gaze over long sternotomy cases.',
        [
          'In a 2024 randomized crossover trial of 19 surgeons performing simulated tasks (Fan et al., Front Public Health, PMID 38264242), prismatic loupes lowered head forward inclination (p < 0.001), cervical erector spinae and upper trapezius activity (p < 0.05), and perceived neck discomfort (p < 0.01) without raising error rates (p = 0.628).',
          'Plan on one to two weeks of practice in clinic or conduit harvest before taking deflected ergonomic prisms into a complex redo CABG.',
          'Ergonomic prismatic options compared: /ergonomic-loupes.',
        ],
        'https://pubmed.ncbi.nlm.nih.gov/37659461/',
        'Mathey-Andrews CA et al. A national survey of occupational musculoskeletal injuries in cardiothoracic surgeons. J Thorac Cardiovasc Surg. 2024. PMID 37659461',
      ),
      section(
        'Deep mediastinal illumination: 10-hour corded packs vs wireless cells',
        'A sternotomy creates a deep, dark box. Overhead OR lights illuminate the sternal retractor blades while leaving the posterior mitral annulus, circumflex obtuse marginals, and left atrial appendage in shadow. Coaxial illumination aligned with your barrels puts light straight down the corridor. Runtime and sterility matter just as much as lux. Wireless frame batteries usually run two to three hours per cell; swapping a dead cell on your nose while scrubbed into a six-hour aortic arch case breaks sterility or pulls a circulator over the sterile field. A corded 10-hour extended pack clipped to your scrub waist under the gown runs all day without interruption.',
        [
          `Sirius corded loupe light: ${luxText('sirius')} with an adjustable spot, 12 g head weight, up to 10 hours on the extended pack, from ${lightStart('sirius')} (${lightBundledStart('sirius')} bundled at ${LIGHT_BUNDLE_PERCENT_OFF}% off with loupes).`,
          `Rigel corded loupe light: ${luxText('rigel')}, fixed 95 mm spot at 42 cm, 11 g head weight, 4 to 10 hour packs, from ${lightStart('rigel')}.`,
          `Band-mounted headlights (Canopus at ${luxText('canopus')}, Canopus XL with top strap, or Arcturus at ${luxText('arcturus')} with 5 to 12 hour runtime) require no waist cable and carry a ${LIGHT_WARRANTY_YEARS}-year light warranty.`,
          'Compare all OR lights and headlights: /surgical-loupes-with-light and /product/lights.',
        ],
      ),
      section(
        'Harvest depth vs pericardial depth: managing working distance',
        'Adult cardiac cases change your eye-to-target distance between phases. Taking down the left internal mammary artery with a sternal retractor tilted up sits closer to your face than sewing a posterior descending artery or a deep mitral valve ring. If you operate at one steady standing height, Apollo locks in at 420, 450, 500, or 550 mm while keeping weight to 55 to 58.2 g. If your working distance swings between leg harvest, pediatric work, and deep adult mediastinal cases, Medusa adjusts smoothly from 300 to 600 mm on one frame.',
        [
          'How to measure standing working distance accurately: /education/working-distance-for-loupes.',
          'Compare Galilean and prismatic depth of field: /education/galilean-vs-prismatic-loupes.',
          'For pediatric and neonatal congenital overlap, see /pediatric-surgery-loupes.',
        ],
      ),
      section(
        'Frames, headbands, and prescription clarity over long pump runs',
        `Conventional 4.5x or 5.0x Keplerian barrels weigh 70 to 90 g before a light mounts on the bridge, which explains why some senior cardiac surgeons wear headband-mounted optics to unload the nose. Headbands add forehead bulk and heat under surgical caps and headlight straps. Lightweight TTL ergonomic frames (55 to 65 g on Apollo and Medusa) paired with a snug rear strap shift load behind the ears without a full forehead band. For ametropic surgeons, built-in carrier prescription lenses (${usd(PRESCRIPTION_PRICE)}) keep astigmatism crisp when dry OR air irritates contact lenses on late redo cases.`,
        [
          'TTL frames vs flip-up hinges explained: /ttl-vs-flip-up-loupes.',
          'Built-in Rx lenses vs contacts guide: /education/prescription-loupes-guide.',
        ],
      ),
      section(
        'Pricing, fellowship stipends, and how HeliosX online fitting works',
        `Rep-quoted prismatic cardiac kits with headlights from legacy brands routinely reach $4,000 to $6,400, often exceeding cardiothoracic fellowship equipment stipends. HeliosX publishes every model price directly online: Kepler starts at ${from('kepler')}, Apollo and Medusa start at ${from('apollo')}, and verified residents and fellows get ${TRAINEE_PERCENT_OFF}% off at checkout (card, Affirm, or Klarna). HeliosX operates online only and does not send reps to hospitals. If you want an in-person rep demo tray at your hospital before deciding, choose a rep-sold brand. When you order from HeliosX, we email a private measurement link right after checkout, our optical specialists verify your pupillary and standing working distance before lenses are set, and custom pairs build and ship worldwide duty-paid in 7 to 14 business days with 30-day free returns on non-Rx orders.`,
        [
          'Compare all major surgical loupe brands side by side: /best-surgical-loupe-brands.',
          'Worldwide Delivered Duty Paid (DDP) shipping and limited lifetime loupe warranty included.',
        ],
      ),
    ],
    recommendedProducts: ['Medusa', 'Apollo', 'Kepler', 'Galileo'],
    faqs: [
      faq(
        'What magnification do most cardiac surgeons use for CABG?',
        'Most adult cardiac surgeons use 3.5x or 4.0x prismatic loupes for coronary artery bypass grafting. That range cleanly resolves 7-0 and 8-0 suture bites on 1.5 mm target vessels while keeping enough field width and depth of field to track motion inside the pericardial well.',
      ),
      faq(
        'Should a cardiothoracic fellow buy 3.5x or 4.5x first?',
        `Start at 3.5x or 4.0x unless you are training exclusively in congenital neonatal cardiac surgery. A 4.0x prismatic loupe (such as HeliosX Apollo 4.0x at ${priceAt('apollo', '4.0x')} or Medusa 4.0x at ${priceAt('medusa', '4.0x')}, before the ${TRAINEE_PERCENT_OFF}% trainee discount) carries from fellowship straight into attending CABG and valve practice without feeling overly tight during harvest and openings.`,
      ),
      faq(
        'Is a wireless loupe light practical for a 6-hour cardiac surgery?',
        `Usually no. Most wireless loupe batteries last 2 to 3 hours per cell, forcing a mid-case swap while you are scrubbed in and gowned. Corded loupe lights with a 10-hour belt pack worn under your gown, such as HeliosX Rigel (${luxText('rigel')}) or Sirius (${luxText('sirius')}), run start to finish on long bypass cases.`,
      ),
      faq(
        'Do ergonomic deflected loupes work for deep sternotomy cases?',
        'Yes. Deflected prismatic optics let you look down into the mediastinum with your head near neutral, cutting forward neck flexion during long standing cases. Expect one to two weeks of hand-eye adaptation during simpler openings or conduit harvests before full comfort on complex anastomoses.',
      ),
      faq(
        'Can one pair cover both conduit harvest and coronary anastomosis?',
        'Yes, if you choose either 3.5x to 4.0x with a mid-range standing working distance or an adjustable working distance loupe. HeliosX Medusa adjusts from 300 to 600 mm, letting one 4.0x frame stay sharp during radial harvest, IMA takedown, and deep posterior pericardial anastomoses.',
      ),
      faq(
        'How much lux do you need for mitral valve and deep pericardial work?',
        `Plan on at least 100,000 lux coaxial illumination at 4.0x magnification. HeliosX Rigel delivers ${luxText('rigel')} (11 g head) and Sirius delivers ${luxText('sirius')} with an adjustable spot to push crisp light down to the mitral annulus without glare on the sternal edges.`,
      ),
      faq(
        'How does HeliosX measure and fit custom cardiac loupes online?',
        'HeliosX sells online only without hospital rep visits. After checkout, you get an email link to submit your pupillary distance (from an optician or PD measurement) and your standing working distance measured in OR shoes at real table height. Specialists verify your measurements before assembly (7 to 14 business days), and non-Rx orders carry 30-day free returns.',
      ),
    ],
    dateModified: DATE_MODIFIED,
  },

  'vascular-surgery-loupes': {
    title: 'Best Vascular Surgery Loupes: A Complete Buying Guide for 2027',
    metaTitle: 'Best Vascular Surgery Loupes: Complete Guide for 2027',
    description: `Vascular surgeon guide to 3.5x, 4.0x, and 4.5x loupes for carotid endarterectomy, distal tibial bypass, AV fistulas, open AAA, lighting, and live prices.`,
    heroKicker: 'Vascular surgery loupes',
    compact: true,
    authorityAudience: 'vascular surgeons',
    answer: `Most vascular surgeons use 3.5x to 4.5x prismatic loupes for carotid endarterectomy, distal femoral-popliteal and tibial bypass anastomoses, and radiocephalic AV fistulas, dropping to 2.5x or 3.5x Galilean only for wide open abdominal aortic exposures. Crisp edge-to-edge optics matter because 6-0, 7-0, and 8-0 polypropylene sutures on calcified tibial arteries or thin venous walls leave zero margin for peripheral blur. HeliosX builds custom vascular loupes at published direct prices: Kepler conventional prismatic (4.0x to 6.0x) from ${from('kepler')}, Apollo ergonomic prismatic from ${from('apollo')}, and Medusa adjustable working distance prismatic (300 to 600 mm for both seated dialysis access and standing bypass cases) from ${from('medusa')}, with ${TRAINEE_PERCENT_OFF}% off for verified vascular trainees, worldwide duty-paid shipping, and a limited lifetime warranty.`,
    intro: 'Vascular surgery splits your week between standing open reconstructions and seated upper-extremity access work. A carotid patch angioplasty, a pedal bypass with 7-0 suture, and a snuffbox AV fistula each sit at a different height and depth. Getting magnification, posture range, and coaxial light right keeps your suture line sharp and your neck intact.',
    why: {
      title: 'Two buying mistakes vascular surgeons make often',
      body: [
        'Sticking with 2.5x Galilean loupes past junior residency is the first mistake. A 2.5x Galilean frame works for open aortic exposure or groin dissection, yet falls short when inspecting an intimal flap during carotid endarterectomy or placing heel and toe stitches on a 2 mm dorsalis pedis artery. Jumping straight to 4.0x prismatic avoids paying twice.',
        'Measuring only one standing height when half your open cases are seated dialysis access is the second mistake. Seated AV fistula creation pulls your eyes to 350 to 420 mm, while a standing fem-pop bypass or open AAA sits at 460 to 540 mm. Fixed-distance barrels force you to hunch or pull back whenever you change chairs.',
      ],
    },
    specTable: {
      title: 'HeliosX vascular surgery loupes: optical specs and published prices',
      lead: `Built to your custom pupillary and working distance after checkout. Published USD prices include frame, worldwide duty-paid shipping, and a limited lifetime warranty. Built-in Rx lenses add ${usd(PRESCRIPTION_PRICE)}; verified vascular residents and fellows get ${TRAINEE_PERCENT_OFF}% off.`,
      columns: ['Model', 'Optics', 'Magnification', 'Field of view', 'Depth of field', 'Weight', 'Working distance', 'Price'],
      rows: [
        MODEL_ROWS.galileo(),
        MODEL_ROWS.kepler(),
        MODEL_ROWS.apollo(),
        MODEL_ROWS.medusa(),
        ['Rep-sold vascular brands (typical quote)', 'Prismatic / Ergo', '3.5x - 5.0x', '55 - 85 mm', '65 - 100 mm', '55 - 90 g', 'Fixed per pair', '$2,800 - $4,800'],
      ],
      note: 'Kepler 4.0x weighs 68 g with a 75 mm field and 80 mm depth of field. Medusa 4.0x weighs 56 g with an 80 mm field, 110 mm depth of field, and 300 to 600 mm working distance adjustment.',
    },
    quickPicks: {
      title: 'Match your vascular practice to a setup',
      rows: [
        {
          task: 'High-volume carotid, distal tibial bypass, and fine arterial anastomosis at direct pricing',
          picks: [
            { label: 'Kepler 4.0x', href: '/product/kepler' },
            { label: 'Rigel 100k lux light', href: '/product/lights' },
          ],
        },
        {
          task: 'Split week of seated AV fistulas (380 mm) and standing open bypasses (480 mm)',
          picks: [
            { label: 'Medusa 4.0x', href: '/product/medusa' },
            { label: 'Rigel 100k lux light', href: '/product/lights' },
          ],
        },
        {
          task: 'Steady table height on carotid and lower-extremity cases, upright neck priority',
          picks: [{ label: 'Apollo 4.0x', href: '/product/apollo' }],
        },
        {
          task: 'Open AAA, aortobifemoral exposure, or PGY-1/PGY-2 integrated vascular trainee',
          picks: [
            { label: 'Galileo 3.0x - 3.5x', href: '/product/galileo' },
            { label: 'Vega 70k lux light', href: '/product/lights' },
          ],
        },
        {
          task: 'Pedal bypass, 8-0 suture work, or fine vein-to-artery micro-anastomosis',
          picks: [
            { label: 'Kepler 5.0x', href: '/product/kepler' },
            { label: 'Medusa 5.0x', href: '/product/medusa' },
          ],
        },
      ],
    },
    tips: {
      title: 'Six checks before buying vascular surgery loupes',
      items: [
        {
          title: 'Choose power around your finest arterial suture',
          body: 'If your routine stops at 5-0 and 6-0 carotid or femoral anastomoses, 3.5x or 4.0x works smoothly. If you sew 7-0 and 8-0 distal tibial or pedal bypasses regularly, 4.0x to 5.0x prismatic pays off right away.',
        },
        {
          title: 'Check seated vs standing working distance before locking specs',
          body: 'Measure seated at the armboard for AV fistula work and standing at the groin for bypasses. If those two numbers differ by more than 60 mm, an adjustable working distance frame saves your neck.',
        },
        {
          title: 'Do not confuse open-surgery neck load with endovascular lead load',
          body: 'Endovascular days stress your lower back under lead aprons, while open vascular days stress your cervical spine under downward loupes. Ergonomic deflected prisms directly address the open-case neck half of that equation.',
        },
        {
          title: 'Pick coaxial light that cuts into deep groin and retroperitoneal incisions',
          body: 'Overhead OR lights miss deep femoral bifurcations, obese groins, and retroperitoneal aortic exposures. Pair 4.0x prismatic loupes with at least 70,000 to 100,000 lux coaxial illumination.',
        },
        {
          title: 'Plan battery runtime for long redo bypasses',
          body: 'A redo femoral-tibial bypass with vein harvest easily crosses four hours. A corded 6-hour or 10-hour pack clipped under your sterile gown eliminates mid-anastomosis battery changes.',
        },
        {
          title: 'Think about wraparound splash protection',
          body: 'Arterial anastomoses carry real blood-spray risk. Choose a frame style with solid side shields or wear protective covers compatible with your carrier lenses.',
        },
      ],
    },
    procedureRows: [
      { procedure: 'Carotid endarterectomy and patch angioplasty', magnification: '3.5x - 4.0x', distance: '420 - 480 mm, standing', pick: 'HeliosX Apollo 4.0x or HeliosX Kepler 4.0x' },
      { procedure: 'Femoral-popliteal and tibial / pedal distal bypass', magnification: '4.0x - 5.0x', distance: '420 - 500 mm, standing', pick: 'HeliosX Kepler 4.0x or HeliosX Kepler 5.0x' },
      { procedure: 'AV fistula creation and dialysis access', magnification: '3.5x - 4.5x', distance: '350 - 430 mm, seated', pick: 'HeliosX Medusa 4.0x' },
      { procedure: 'Open AAA and aortoiliac reconstruction', magnification: '2.5x - 3.5x', distance: '460 - 550 mm, standing', pick: 'HeliosX Galileo 3.0x or HeliosX Medusa 3.0x' },
      { procedure: 'Brachial / radial embolectomy and trauma repair', magnification: '3.5x - 4.5x', distance: '380 - 460 mm, seated or standing', pick: 'HeliosX Medusa 4.0x' },
    ],
    competitorName: 'Rep-sold vascular brands (Designs for Vision, Orascoptic, SurgiTel, ZEISS)',
    comparisonRows: [
      {
        feature: 'Published prismatic pricing',
        heliosx: `${priceRange('kepler')} (Kepler); ${priceRange('medusa')} (Medusa / Apollo)`,
        other: 'Quote only; typically $2,800 - $4,800 for loupes alone, $3,600 - $5,800 with light',
      },
      {
        feature: 'Seated AV access + standing bypass range',
        heliosx: 'Medusa adjusts 300 - 600 mm on one pair',
        other: 'Fixed to one working distance per pair',
      },
      {
        feature: 'Coaxial LED lighting',
        heliosx: `Vega (${luxText('vega')}) from ${lightStart('vega')}; Rigel (${luxText('rigel')}) from ${lightStart('rigel')} (10% off bundled)`,
        other: 'Brand-matched LED light kits typically $950 - $1,800+',
      },
      {
        feature: 'Frame weight',
        heliosx: '35 - 37 g Galileo; 55 - 65 g Apollo / Medusa; 68 - 85 g Kepler',
        other: '55 - 90 g across prismatic and ergonomic lines',
      },
      {
        feature: 'Trainee discount',
        heliosx: `${TRAINEE_PERCENT_OFF}% off published prices for verified vascular residents and fellows`,
        other: 'Program-dependent rep quotes',
      },
      {
        feature: 'Warranty and returns',
        heliosx: `Limited lifetime loupe warranty; ${LIGHT_WARRANTY_YEARS}-yr light warranty; 30-day free returns on non-Rx`,
        other: 'Brand-dependent warranties (often 1 - 5 yrs on lights)',
      },
    ],
    proofPoints: [
      'Edge-to-edge prismatic clarity for 5-0 to 8-0 vascular suture lines.',
      `Kepler prismatic from ${from('kepler')}, ${TRAINEE_PERCENT_OFF}% off for vascular trainees.`,
      'Custom PD and working distance, duty-paid worldwide shipping, lifetime warranty.',
    ],
    sections: [
      section(
        'Suture caliber and magnification: matching 5-0 through 8-0 vessels',
        'Vascular magnification tracks vessel diameter and suture size. Open aortic work using 3-0 or 4-0 polypropylene needs a broad retroperitoneal view, so 2.5x or 3.0x Galilean (Galileo 150 to 170 mm field) gives plenty of context while spotting lumbar branches. Moving to carotid endarterectomy with 6-0 suture calls for crisp intimal transition visibility at 3.5x to 4.0x prismatic. Distal crural and pedal bypasses using 7-0 or 8-0 suture on 1.5 to 2.5 mm arteries reward 4.0x to 5.0x prismatic optics (Kepler 4.0x at 75 mm field, or Medusa 4.0x at 80 mm field) where back-wall catches are unforgiving.',
        [
          '2.5x to 3.5x Galilean: Open AAA, iliac exposure, groin dissection, and saphenous vein conduit harvest.',
          '4.0x prismatic: Carotid endarterectomy, femoral-popliteal bypass, and radiocephalic or brachiocephalic AV fistulas.',
          '5.0x prismatic: Tibial, peroneal, and dorsalis pedis anastomoses using 7-0 or 8-0 polypropylene.',
          'For cardiothoracic coronary and valve setups, see /cardiac-surgery-loupes. For emergency vessel repair on call, see /trauma-surgery-loupes.',
        ],
      ),
      section(
        'Open surgery neck pain vs endovascular back pain: SVS survey data',
        'Vascular surgeons carry a double musculoskeletal burden. In a national Society for Vascular Surgery Wellness Task Force study published in the Journal of Vascular Surgery (Wohlauer et al., 2021, PMID 32890720), surgeons reported a mean Borg pain score of 4.4 out of 10 after a full day of open surgery and 3.9 after endovascular work. Pain after endovascular cases peaked in the lower back from standing in lead, while pain after open vascular surgery peaked in the neck. Nearly 40% of respondents reported chronic work-related pain affecting daily life and sleep. Deflected ergonomic prisms directly reduce static neck flexion during open vascular anastomoses.',
        [
          'In a 2024 randomized crossover trial of 19 surgeons (Fan et al., Front Public Health, PMID 38264242), prismatic loupes cut forward head tilt (p < 0.001), reduced neck muscle load (p < 0.05), and lowered perceived neck discomfort (p < 0.01) with no rise in surgical errors (p = 0.628).',
          'Compare ergonomic prismatic designs: /ergonomic-loupes.',
        ],
        'https://pubmed.ncbi.nlm.nih.gov/32890720/',
        'Wohlauer MV et al. Physical pain and musculoskeletal discomfort in vascular surgeons. J Vasc Surg. 2021;73(4):1414-1421. PMID 32890720',
      ),
      section(
        'Seated AV fistula creation vs standing distal bypass',
        'Few specialties switch operating posture as sharply as vascular surgery. Creating a wrist radiocephalic fistula seated at an armboard puts your eyes 350 to 420 mm above the radial artery. Standing at the thigh or calf for a femoral-anterior tibial bypass stretches that working distance to 450 to 520 mm. At 4.0x prismatic, depth of field runs 80 to 110 mm, meaning a fixed-distance frame measured for standing bypasses goes blurry the moment you sit down for dialysis access. Medusa solves that split with a 300 to 600 mm adjustable working distance on one pair, while surgeons who operate mostly standing at one height can run Apollo or Kepler.',
        [
          'Step-by-step working distance measurement guide: /education/working-distance-for-loupes.',
          'Galilean vs prismatic optics explained: /education/galilean-vs-prismatic-loupes.',
        ],
      ),
      section(
        'Deep groin, carotid, and retroperitoneal lighting',
        'Deep femoral bifurcations, scarred redo groins, and high carotid bifurcations under the mandible lose overhead light fast. Once you move to 4.0x prismatic magnification, aperture size shrinks and ambient brightness drops further. A coaxial LED mounted directly on your frame bridge tracks every head angle down the incision. Vega (70,000 lux, 90 mm spot, 10 g head) handles 3.0x to 4.0x access and carotid cases cleanly; Rigel (100,000 lux, 95 mm spot, 11 g head) and Sirius (150,000 lux, adjustable spot, 12 g head) punch through deep obese groins and open aortic exposures.',
        [
          `Vega corded loupe light from ${lightStart('vega')} (${lightBundledStart('vega')} bundled with loupes); Rigel from ${lightStart('rigel')} (${lightBundledStart('rigel')} bundled).`,
          'Choose the 6-hour slim pack or 10-hour extended belt pack under your sterile gown so you never swap batteries mid-anastomosis.',
          'Full surgical lighting breakdown: /surgical-loupes-with-light and /product/lights.',
        ],
      ),
      section(
        'When vascular loupes reach their limit and microsurgery begins',
        `Vascular surgeons do almost all arterial and venous reconstructions in loupes because mobility around the table, rapid clamp repositioning, and wide proximal-to-distal context matter more than 15x zoom. The exception is sub-1 mm lymphatic, pedal, or complex microvascular flap work, where true operating microscope optics take over. Keep prescription habits practical if you occasionally move to a microscope or hybrid suite monitors: built-in carrier Rx lenses (${usd(PRESCRIPTION_PRICE)}) keep open suture lines razor sharp and resist dry-eye blur, while contacts make switching between fluoroscopy screens and loupes faster.`,
        [
          'Microsurgery optics boundary: /loupes-for-microsurgery.',
          'Prescription carrier lenses vs contacts: /education/prescription-loupes-guide.',
        ],
      ),
      section(
        'Direct online pricing, fellowship stipends, and fitting without a rep',
        `Integrated vascular surgery residents and fellows often receive modest educational stipends that cover only part of a $3,600 to $5,800 rep-sold loupe and light kit. HeliosX publishes full pricing online: Kepler starts at ${from('kepler')}, Apollo and Medusa start at ${from('apollo')}, and verified trainees receive ${TRAINEE_PERCENT_OFF}% off at checkout with card, Affirm, or Klarna. HeliosX sells online only and does not send local reps to hospitals. If you want a rep to bring demo frames to your department, choose a rep-based brand. With HeliosX, you receive a private measurement link right after checkout, our specialists review your pupillary distance and working distances before assembly, and custom pairs ship worldwide duty-paid in 7 to 14 business days with 30-day free returns on non-Rx pairs.`,
        [
          'Compare legacy and direct surgical loupe brands: /best-surgical-loupe-brands.',
          'Worldwide DDP shipping and limited lifetime loupe warranty included.',
        ],
      ),
    ],
    recommendedProducts: ['Kepler', 'Medusa', 'Apollo', 'Galileo'],
    faqs: [
      faq(
        'Are 3.5x or 4.0x loupes better for vascular surgery?',
        'Most attending vascular surgeons land at 4.0x prismatic if they perform regular distal tibial bypasses and carotid endarterectomies, because 4.0x cleanly resolves 6-0 to 8-0 suture and intimal flaps. If your practice leans heavily toward open aortic work and general exposure, 3.5x gives a wider field.',
      ),
      faq(
        'Which loupe handles both seated AV fistulas and standing bypasses?',
        `HeliosX Medusa (from ${from('medusa')}) adjusts working distance from 300 to 600 mm on a single frame. That covers a 370 mm seated armboard posture for dialysis access and a 500 mm standing posture for femoral-tibial bypass without losing focus.`,
      ),
      faq(
        'Is 4.0x Kepler or 4.0x Apollo better for a vascular surgery fellow?',
        `Kepler 4.0x (${priceAt('kepler', '4.0x')} before the ${TRAINEE_PERCENT_OFF}% trainee discount) gives crisp conventional prismatic optics at the lowest prismatic price. Apollo 4.0x (${priceAt('apollo', '4.0x')}) adds deflected ergonomic prisms and cuts weight to 56 g to keep your neck upright over long open cases.`,
      ),
      faq(
        'What light output do vascular surgeons need for deep groin and carotid cases?',
        `Pair 3.0x to 4.0x loupes with Vega (${luxText('vega')}, 90 mm spot) or Rigel (${luxText('rigel')}, 95 mm spot) on a 6-hour or 10-hour corded belt pack. Bundling a light with HeliosX loupes takes ${LIGHT_BUNDLE_PERCENT_OFF}% off the light price.`,
      ),
      faq(
        'Can I wear vascular loupes while looking at fluoroscopy monitors in hybrid cases?',
        'Yes, through the carrier lens around the ocular barrels. Conventional TTL frames leave clear peripheral carrier glass above and around the barrels so you can glance up at the C-arm screen without removing your frame.',
      ),
      faq(
        'How does HeliosX fit custom vascular loupes without a hospital rep?',
        'HeliosX sells online only. After checkout, we send a measurement link where you submit your pupillary distance and your measured operating working distance. Our specialists verify the specs before building your frame (7 to 14 business days), and non-prescription orders include 30-day free returns.',
      ),
    ],
    dateModified: DATE_MODIFIED,
  },

  'ent-otolaryngology-loupes': {
    title: "Best ENT & Otolaryngology Loupes: A Surgeon's Guide for 2027",
    metaTitle: 'Best ENT & Otolaryngology Loupes: Guide for 2027',
    description: `ENT surgeon guide to 2.5x to 4.0x loupes for thyroid, parotid, neck dissection, and facial plastics, plus microscope boundaries, deep lighting, and prices.`,
    heroKicker: 'ENT and otolaryngology loupes',
    compact: true,
    authorityAudience: 'ENT and head-and-neck surgeons',
    answer: `Most otolaryngologists choose 3.0x to 4.0x loupes for thyroidectomy, parathyroidectomy, parotidectomy, and neck dissection, keeping the operating microscope or rigid endoscope for otology, microlaryngology, and sinus surgery. Protecting the recurrent laryngeal nerve, parathyroid blood supply, and facial nerve branches depends on crisp tissue contrast and coaxial light down narrow cervical corridors. HeliosX builds custom ENT optics at published direct prices: lightweight Galileo Galilean (35 to 37 g) from ${from('galileo')}, Apollo ergonomic prismatic (3.0x to 6.0x) from ${from('apollo')}, and Medusa adjustable working distance prismatic (300 to 600 mm for head-and-neck free flaps and transoral shifts) from ${from('medusa')}, with ${TRAINEE_PERCENT_OFF}% off for verified ENT residents and fellows, worldwide duty-paid shipping, and a limited lifetime warranty.`,
    intro: 'Otolaryngology spans some of the tightest surgical anatomy in the body. One clinic week moves from thyroid lobectomy and parotid facial nerve dissection to selective neck dissection, rhinoplasty, or transoral resection. Choosing magnification that resolves 1 mm nerve branches while staying light and well lit makes every open head-and-neck case cleaner.',
    why: {
      title: 'Two buying mistakes ENT surgeons run into early',
      body: [
        'Over-magnifying general head-and-neck surgery is the first mistake. Jumping to 4.5x or 5.0x for routine thyroidectomy or neck dissection narrows your field down to a tiny circle, making it harder to track the carotid sheath, internal jugular vein, and strap muscles together. Most endocrine and head-and-neck attendings stay at 2.5x to 3.5x Galilean or 3.0x to 4.0x prismatic, reserving 4.5x+ for microvascular free flaps.',
        'Under-investing in deep-cavity coaxial light is the second mistake. Overhead OR spotlights bounce off retractors and leave the tracheoesophageal groove, tonsillar fossa, and posterior pharynx dark. Without a tight coaxial beam aligned to your eyes, magnification only enlarges a shadow.',
      ],
    },
    specTable: {
      title: 'HeliosX ENT and otolaryngology loupes: specs and published prices',
      lead: `Custom-built to your pupillary and working distance after checkout. Prices are in USD and include frame, worldwide duty-paid shipping, and a limited lifetime warranty. Built-in Rx lenses add ${usd(PRESCRIPTION_PRICE)}; verified ENT residents and fellows receive ${TRAINEE_PERCENT_OFF}% off.`,
      columns: ['Model', 'Optics', 'Magnification', 'Field of view', 'Depth of field', 'Weight', 'Working distance', 'Price'],
      rows: [
        MODEL_ROWS.galileo(),
        MODEL_ROWS.kepler(),
        MODEL_ROWS.apollo(),
        MODEL_ROWS.medusa(),
        ['Rep-sold ENT brands (typical quote)', 'Galilean / Prismatic', '2.5x - 4.5x', '60 - 130 mm', '75 - 180 mm', '40 - 85 g', 'Fixed per pair', '$2,400 - $4,600'],
      ],
      note: 'Galileo 3.0x weighs 36 g with a 150 mm field and 200 mm depth of field. Apollo 3.0x and 4.0x weigh 55 to 56 g with deflected ergonomic prisms for upright neck posture.',
    },
    quickPicks: {
      title: 'Match your ENT subspecialty to a setup',
      rows: [
        {
          task: 'Thyroid, parathyroid, and parotidectomy (RLN and facial nerve dissection, neck comfort first)',
          picks: [
            { label: 'Apollo 3.0x - 4.0x', href: '/product/apollo' },
            { label: 'Vega 70k lux light', href: '/product/lights' },
          ],
        },
        {
          task: 'General ENT, selective neck dissection, and PGY-1 to PGY-3 residency call',
          picks: [
            { label: 'Galileo 3.0x - 3.5x', href: '/product/galileo' },
            { label: 'Vega 70k lux light', href: '/product/lights' },
          ],
        },
        {
          task: 'Head-and-neck reconstructive free flaps, microvascular inset, and facial plastics',
          picks: [
            { label: 'Medusa 4.0x - 5.0x', href: '/product/medusa' },
            { label: 'Sirius 150k lux light', href: '/product/lights' },
          ],
        },
        {
          task: 'Deep transoral, pharyngeal, or pediatric airway exposure without a loupe waist pack',
          picks: [{ label: 'Canopus / Arcturus headlight', href: '/product/lights' }],
        },
      ],
    },
    tips: {
      title: 'Six checks before ordering ENT loupes',
      items: [
        {
          title: 'Separate open head-and-neck loupe work from microscope cases',
          body: 'You will not wear loupes for mastoidectomy, stapedotomy, microlaryngoscopy, or endoscopic sinus surgery. Buy loupes strictly for your open neck, parotid, thyroid, facial plastic, and oral cavity workload.',
        },
        {
          title: 'Stay in 2.5x to 4.0x for routine neck and endocrine cases',
          body: 'Thyroidectomy and parotidectomy demand clear visualization of the recurrent laryngeal nerve, external branch of the superior laryngeal nerve, and facial nerve pes anserinus without losing regional landmarks.',
        },
        {
          title: 'Check headlight compatibility if you wear a separate band lamp',
          body: 'Many ENT surgeons already love a high-output headlight for tonsillectomy and transoral cases. Make sure your loupe frame brow sits comfortably beneath a padded headlight band, or mount a 10 to 12 g clip-on LED directly to the frame.',
        },
        {
          title: 'Measure standing for neck dissections and seated for facial plastics',
          body: 'Thyroid and neck cases are almost always standing (420 to 480 mm), while facial plastic closures or microvascular free-flap anastomoses are often seated closer (360 to 420 mm). Measure your primary posture or choose adjustable Medusa.',
        },
        {
          title: 'Consider wireless vs corded battery around short turnover lists',
          body: 'For high-turnover clinic and short outpatient ENT days (30 to 90 minute cases), wireless Nova (three 3-hour cells) swaps easily between patients. For four-hour free-flap or composite resections, stick to a 6-hour or 10-hour corded belt pack.',
        },
        {
          title: 'Plan contacts vs built-in Rx around microscope handoffs',
          body: `If your day alternates between loupes, rigid endoscopes, and the ear microscope, contact lenses keep transitions quick. If your practice is mostly open head-and-neck surgery, built-in Rx lenses (${usd(PRESCRIPTION_PRICE)}) hold sharp focus without dry-eye fatigue.`,
        },
      ],
    },
    procedureRows: [
      { procedure: 'Thyroidectomy and parathyroidectomy (RLN preservation)', magnification: '3.0x - 4.0x', distance: '400 - 460 mm, standing', pick: 'HeliosX Apollo 3.0x or HeliosX Galileo 3.5x' },
      { procedure: 'Parotidectomy and facial nerve dissection', magnification: '3.5x - 4.0x', distance: '400 - 460 mm, standing', pick: 'HeliosX Apollo 4.0x with Vega light' },
      { procedure: 'Modified radical and selective neck dissection', magnification: '2.5x - 3.5x', distance: '440 - 500 mm, standing', pick: 'HeliosX Galileo 3.0x' },
      { procedure: 'Facial plastics, rhinoplasty, and local flaps', magnification: '2.5x - 3.5x', distance: '380 - 450 mm, standing or seated', pick: 'HeliosX Galileo 3.0x or HeliosX Apollo 3.0x' },
      { procedure: 'Head-and-neck free-flap microvascular reconstruction', magnification: '4.0x - 6.0x', distance: '350 - 440 mm, seated or standing', pick: 'HeliosX Medusa 5.0x (microscope for small vessels)' },
      { procedure: 'Otology (mastoid, stapes), microlaryngology, and FESS', magnification: 'Microscope or endoscope', distance: 'Fixed optical axis', pick: 'Remove loupes; use microscope or rigid endoscope' },
    ],
    competitorName: 'Rep-sold ENT brands (Designs for Vision, Orascoptic, SurgiTel, ZEISS)',
    comparisonRows: [
      {
        feature: 'Published Galilean and prismatic pricing',
        heliosx: `${priceRange('galileo')} (Galileo); ${priceRange('apollo')} (Apollo); ${priceRange('medusa')} (Medusa)`,
        other: 'Quote only; typically $1,800 - $3,200 Galilean, $2,800 - $4,600+ prismatic',
      },
      {
        feature: 'Deep oral and cervical illumination',
        heliosx: `Vega (${luxText('vega')}) from ${lightStart('vega')}; Sirius (${luxText('sirius')}) from ${lightStart('sirius')}; Canopus headlight (${luxText('canopus')}) ${lightStart('canopus')}`,
        other: 'Rep-sold LED headlights and loupe lights typically $900 - $2,000+',
      },
      {
        feature: 'Weight for full clinic and OR days',
        heliosx: '35 - 37 g Galileo; 55 - 65 g Apollo / Medusa ergonomic prisms',
        other: '40 - 85 g across Galilean and prismatic frames',
      },
      {
        feature: 'Multi-posture working distance',
        heliosx: 'Medusa adjusts 300 - 600 mm for standing neck and seated free-flap work',
        other: 'Fixed to one working distance per pair',
      },
      {
        feature: 'Residency and fellowship discount',
        heliosx: `${TRAINEE_PERCENT_OFF}% off published prices for verified ENT residents and fellows`,
        other: 'Varies by rep and residency program',
      },
      {
        feature: 'Warranty and returns',
        heliosx: `Limited lifetime loupe warranty; ${LIGHT_WARRANTY_YEARS}-yr light warranty; 30-day free returns on non-Rx`,
        other: 'Brand-dependent warranties (typically 1 - 5 yrs on lights)',
      },
    ],
    proofPoints: [
      'Lightweight 35 - 37 g Galilean and 55 - 65 g ergonomic prismatic frames.',
      `Direct published pricing from ${from('galileo')}, ${TRAINEE_PERCENT_OFF}% off for ENT trainees.`,
      'Custom PD and working distance, duty-paid worldwide shipping, lifetime warranty.',
    ],
    sections: [
      section(
        'Thyroid, parotid, and neck dissection: choosing 3.0x vs 3.5x vs 4.0x',
        'In open head-and-neck surgery, magnification has to resolve delicate neural and vascular structures without blinding you to adjacent anatomy. During thyroidectomy, distinguishing a 1 to 2 mm recurrent laryngeal nerve and preserving a parathyroid vascular pedicle works well at 3.0x to 3.5x. Parotidectomy rewards 3.5x to 4.0x prismatic clarity when tracing the main facial nerve trunk and fine peripheral branches across the gland. During selective or modified radical neck dissection, a wide 2.5x to 3.5x field (Galileo 3.0x gives a 150 mm field and 200 mm depth of field) keeps the spinal accessory nerve, hypoglossal nerve, and internal jugular vein simultaneously in view.',
        [
          '2.5x to 3.5x Galilean (Galileo): Lightest everyday option for general ENT, neck dissections, and junior residency.',
          '3.0x to 4.0x ergonomic prismatic (Apollo): Sharper edge resolution for thyroid, parathyroid, and parotid nerve dissection with an upright neck.',
          '4.0x to 6.0x adjustable prismatic (Medusa): Built for head-and-neck reconstructive surgeons handling microvascular free flaps and varied operating postures.',
          'Oral cavity and jaw overlap: /maxillofacial-surgery-loupes. Microvascular free-flap guide: /loupes-for-microsurgery.',
        ],
      ),
      section(
        'Where ENT loupes stop: otology, microlaryngology, and sinus endoscopy',
        'No loupe replaces the otologic operating microscope or rigid Hopkins rod endoscopes. Middle-ear surgery (tympanoplasty, ossiculoplasty, stapedotomy, and mastoidectomy) needs 6x to 25x coaxial illumination down a narrow ear canal. Microlaryngeal phonosurgery requires binocular beam-aligned magnification through a laryngoscope, and functional endoscopic sinus surgery relies on angled high-definition endoscopes. Keep loupes strictly for open cervical, salivary, facial plastic, transoral, and microvascular flap cases, and avoid paying for extreme 8.0x barrels expecting them to cover ear or laryngeal work.',
        [
          'Remove loupes before stepping to the ear or laryngeal microscope; loupe oculars cannot align with microscope eyepieces.',
          'Contact lens wearers move between open loupe cases and microscope or endoscope cases without swapping glasses.',
        ],
      ),
      section(
        'Neck and shoulder strain in otolaryngology: national survey evidence',
        'Head-and-neck procedures often force sustained static flexion over a small cervical incision, compounded by heavy headlights. In a national cross-sectional survey of otolaryngologists published in The Laryngoscope (Ho et al., 2018, PMID 28895155), 63.9% reported work-related musculoskeletal symptoms. The neck and shoulders ranked as the most affected areas across subspecialties, most symptoms began as early as residency or fellowship, and 69.6% of surgeons who consciously applied ergonomic principles reported symptom improvement. Deflected ergonomic prismatic loupes support an upright head posture during downward neck dissections.',
        [
          'A 2024 randomized crossover trial of 19 surgeons (Fan et al., Front Public Health, PMID 38264242) showed prismatic loupes significantly reduced head forward inclination (p < 0.001), cervical muscle activity (p < 0.05), and neck discomfort (p < 0.01) without increasing error rates (p = 0.628).',
          'Ergonomic prismatic loupes compared: /ergonomic-loupes.',
        ],
        'https://pubmed.ncbi.nlm.nih.gov/28895155/',
        'Ho TT et al. Work-related musculoskeletal symptoms among otolaryngologists by subspecialty: A national survey. Laryngoscope. 2018;128(3):632-640. PMID 28895155',
      ),
      section(
        'Coaxial illumination for deep cervical, oral, and pharyngeal corridors',
        'The tracheoesophageal groove, parapharyngeal space, and posterior oral cavity sit deep behind narrow skin flaps or mouth gags where ceiling lamps cast hard shadows. A coaxial LED mounted directly on your loupe frame follows your exact visual axis into the incision. For routine thyroid, parotid, and facial plastic work at 2.5x to 4.0x, Vega (70,000 lux, 90 mm spot, 10 g head) delivers clean neutral illumination with almost no bridge weight. For deep transoral, pharyngeal, or composite resection corridors, Sirius (150,000 lux, adjustable spot, 12 g head) or the band-mounted Canopus headlight (198,000 lux, adjustable 10 to 90 mm spot) pushes bright light all the way to the posterior pharyngeal wall.',
        [
          `Vega corded loupe light from ${lightStart('vega')} (${lightBundledStart('vega')} bundled at ${LIGHT_BUNDLE_PERCENT_OFF}% off); Sirius from ${lightStart('sirius')} (${lightBundledStart('sirius')} bundled).`,
          `For cordless short-case lists, Nova wireless (${luxText('nova')}, 29 g, three 3-hour batteries) is ${lightStart('nova')}; band headlights run ${lightStart('antares')} to ${lightStart('arcturus')}.`,
          'Compare all surgical lights and headlights: /surgical-loupes-with-light and /product/lights.',
        ],
      ),
      section(
        'Working distance and prescription habits across clinic and OR',
        `Standing over a supine patient for thyroidectomy or neck dissection typically puts your eyes 400 to 460 mm from the neck. Sitting at the head of the bed for cleft, facial plastic, or microvascular flap inset shortens working distance to 360 to 420 mm. Fixed-distance frames (Galileo or Apollo) work cleanly when your open case posture stays consistent; Medusa (300 to 600 mm adjustable) handles surgeons who alternate between seated facial plastics and standing head-and-neck oncology. If you need refractive correction, built-in carrier Rx lenses (${usd(PRESCRIPTION_PRICE)}) keep fine neural fascicles crisp during long composite resections without contact-lens dryness.`,
        [
          'Measuring working distance correctly: /education/working-distance-for-loupes.',
          'Prescription carrier lenses vs contacts: /education/prescription-loupes-guide.',
        ],
      ),
      section(
        'Direct pricing, ENT residency stipends, and online fitting',
        `Otolaryngology residents often buy their first loupes in PGY-2 or PGY-3 on limited book funds while facing $2,400 to $4,600+ rep quotes. HeliosX lists every price directly on the page: Galileo starts at ${from('galileo')}, Kepler at ${from('kepler')}, and Apollo and Medusa at ${from('apollo')}, with ${TRAINEE_PERCENT_OFF}% off for verified residents and fellows via card, Affirm, or Klarna. HeliosX sells online only and does not send reps to hospitals. If you prefer an in-hospital rep fitting tray before purchasing, choose a rep-fitted brand. When you order online with HeliosX, we email a private measurement link right after checkout, specialists confirm your pupillary and working distance before building your frame, and orders ship worldwide duty-paid in 7 to 14 business days with 30-day free returns on non-Rx pairs.`,
        [
          'Compare all major surgical loupe brands: /best-surgical-loupe-brands.',
          'Worldwide Delivered Duty Paid (DDP) shipping and limited lifetime loupe warranty included.',
        ],
      ),
    ],
    recommendedProducts: ['Apollo', 'Galileo', 'Medusa', 'Kepler'],
    faqs: [
      faq(
        'What magnification do most ENT surgeons wear for thyroid and parotid surgery?',
        'Most ENT and head-and-neck surgeons wear 3.0x to 4.0x loupes for thyroidectomy, parathyroidectomy, and parotidectomy. That range resolves the recurrent laryngeal nerve, parathyroid blood supply, and facial nerve branches while preserving enough surrounding field width.',
      ),
      faq(
        'Can ENT loupes replace an operating microscope for ear or laryngeal surgery?',
        'No. Otologic procedures (mastoidectomy, tympanoplasty, stapes surgery) and microlaryngoscopy require an operating microscope for high coaxial zoom down narrow canals, and sinus surgery relies on rigid endoscopes. Loupes cover open head-and-neck, facial plastic, and transoral cases.',
      ),
      faq(
        'Should an ENT resident buy 2.5x or 3.5x loupes first?',
        `Most ENT residents choose 3.0x or 3.5x (such as HeliosX Galileo 3.0x at ${priceAt('galileo', '3.0x')} or Apollo 3.0x at ${priceAt('apollo', '3.0x')}, before the ${TRAINEE_PERCENT_OFF}% trainee discount). Going up to 3.0x or 3.5x avoids outgrowing 2.5x once thyroid and parotid cases ramp up in senior years.`,
      ),
      faq(
        'Which light works best for deep oral and pharyngeal ENT cases?',
        `For routine open neck work up to 4.0x, Vega (${luxText('vega')}, 10 g head) is light and bright. For deep transoral, tonsillar, or pharyngeal fields, Sirius (${luxText('sirius')}, adjustable spot) or the Canopus band headlight (${luxText('canopus')}) delivers tight, shadow-free illumination.`,
      ),
      faq(
        'Do I need a corded or wireless loupe light for ENT surgery?',
        'If most of your open cases run under two hours with quick room turnover, wireless Nova (three 3-hour batteries) removes waist cables cleanly. If you perform four-hour neck dissections or free-flap reconstructions, a corded 6-hour or 10-hour belt pack avoids mid-case battery swaps.',
      ),
      faq(
        'How does HeliosX fit custom ENT loupes without an in-person rep?',
        'HeliosX sells online only without hospital rep visits. After checkout, you receive an email link to submit your pupillary distance and operating working distance. Our specialists review every measurement before assembly (7 to 14 business days), and non-prescription orders include 30-day free returns.',
      ),
    ],
    dateModified: DATE_MODIFIED,
  },

  'ophthalmic-surgery-loupes': {
    title: 'Best Ophthalmic & Oculoplastic Loupes: A Guide for 2027',
    metaTitle: 'Best Ophthalmic & Oculoplastic Loupes: 2027 Guide',
    description: `Oculoplastic and extraocular loupe guide for blepharoplasty, ptosis, DCR, strabismus, and orbital work, plus intraocular microscope limits and live pricing.`,
    heroKicker: 'Ophthalmic and oculoplastic loupes',
    compact: true,
    authorityAudience: 'ophthalmic and oculoplastic surgeons',
    answer: `Ophthalmic plastic, pediatric strabismus, and orbital surgeons typically choose 2.5x to 3.5x lightweight Galilean loupes for blepharoplasty, ptosis repair, and clinic eyelid procedures, stepping up to 3.5x or 4.0x prismatic for external DCR, canalicular repair, and deep orbital reconstruction. Intraocular procedures (cataract, corneal, glaucoma, and vitreoretinal surgery) belong strictly under the ophthalmic operating microscope, never loupes. HeliosX builds custom seated oculoplastic optics at published direct prices: Newton Galilean from ${from('newton')}, Galileo ultra-light Galilean (35 to 37 g) from ${from('galileo')}, Apollo ergonomic prismatic (3.0x to 6.0x) from ${from('apollo')}, and Kepler conventional prismatic from ${from('kepler')}, with ${TRAINEE_PERCENT_OFF}% off for verified ophthalmology residents and ASOPRS fellows, worldwide duty-paid shipping, and a limited lifetime warranty.`,
    intro: 'Extraocular and oculoplastic surgery asks for steady, seated precision on thin eyelid skin, levator aponeurosis, extraocular muscles, and lacrimal canaliculi. You sit close at the head of the bed for hours, often switching between clinic minor rooms and the ambulatory surgery center. Frame weight, short seated working distance, and soft glare-free illumination decide whether your loupes feel natural all day.',
    why: {
      title: 'Two mistakes ophthalmic and oculoplastic buyers make',
      body: [
        'Ordering heavy high-magnification barrels for routine eyelid work is the first mistake. Upper and lower blepharoplasty, ptosis repair, and chalazion or lid-lesion excisions need binocular symmetry across both lids and a generous depth of field. Heavy 4.5x+ barrels narrow your view to one corner of the eyelid and dig into your nose bridge by case four.',
        'Blasting a harsh, overly focused 150,000 lux beam straight onto wet periocular tissue is the second mistake. Excess glare washes out fine orbicularis and orbital septum planes, creates bright reflections off corneal shields and steel forceps, and fatigues your eyes. Most oculoplastic work looks sharper under a smooth 50,000 to 70,000 lux spot.',
      ],
    },
    specTable: {
      title: 'HeliosX ophthalmic and oculoplastic loupes: specs and prices',
      lead: `Built to your seated working distance and pupillary distance after checkout. Prices are in USD and include frame, worldwide duty-paid shipping, and a limited lifetime warranty. Built-in Rx lenses add ${usd(PRESCRIPTION_PRICE)}; verified residents and fellows get ${TRAINEE_PERCENT_OFF}% off.`,
      columns: ['Model', 'Optics', 'Magnification', 'Field of view', 'Depth of field', 'Weight', 'Working distance', 'Price'],
      rows: [
        MODEL_ROWS.newton(),
        MODEL_ROWS.galileo(),
        MODEL_ROWS.apollo(),
        MODEL_ROWS.kepler(),
        ['Rep-sold oculoplastic brands (typical quote)', 'Galilean / Prismatic', '2.5x - 4.0x', '70 - 140 mm', '80 - 180 mm', '38 - 78 g', 'Fixed per pair', '$1,900 - $4,200'],
      ],
      note: 'Galileo 2.5x and 3.0x weigh 35 to 36 g with a 150 to 170 mm field and 200 mm depth of field. Apollo 3.0x and 4.0x weigh 55 to 56 g with deflected ergonomic prisms for upright seated posture.',
    },
    quickPicks: {
      title: 'Match your oculoplastic or extraocular workload to a setup',
      rows: [
        {
          task: 'Blepharoplasty, ptosis repair, lid lesions, and clinic oculoplastic lists',
          picks: [
            { label: 'Galileo 2.5x - 3.0x', href: '/product/galileo' },
            { label: 'Polaris 50k lux light', href: '/product/lights' },
          ],
        },
        {
          task: 'External DCR, lacrimal canalicular repair, and strabismus lists with neck comfort first',
          picks: [
            { label: 'Apollo 3.0x - 4.0x', href: '/product/apollo' },
            { label: 'Vega 70k lux light', href: '/product/lights' },
          ],
        },
        {
          task: 'Deep orbital fracture repair, orbital decompression, and fine lid reconstruction',
          picks: [
            { label: 'Kepler 4.0x', href: '/product/kepler' },
            { label: 'Vega 70k lux light', href: '/product/lights' },
          ],
        },
        {
          task: 'Ophthalmology resident starting strabismus, lid lacerations, and minor procedures',
          picks: [
            { label: 'Newton 2.5x - 3.0x', href: '/product/newton' },
            { label: 'Galileo 3.0x', href: '/product/galileo' },
          ],
        },
      ],
    },
    tips: {
      title: 'Six checks before ordering ophthalmic and oculoplastic loupes',
      items: [
        {
          title: 'Keep intraocular cases strictly on the operating microscope',
          body: 'Loupes never substitute for the ophthalmic microscope in cataract, corneal, glaucoma, or vitreoretinal surgery. Buy loupes specifically for eyelids, lacrimal drainage, extraocular muscles, and orbital work.',
        },
        {
          title: 'Measure seated at the head of the bed with wrists supported',
          body: 'Oculoplastic surgeons usually sit closer than general surgeons, around 350 to 420 mm. Measure in your real stool position with elbows tucked and head neutral rather than standing over a desk.',
        },
        {
          title: 'Choose wide-field 2.5x to 3.0x for bilateral eyelid symmetry',
          body: 'Assessing lid crease height and contour during bilateral blepharoplasty or ptosis repair is far easier when you see the entire palpebral fissure and brow margin in one view.',
        },
        {
          title: 'Control glare around wet tissues and metallic instruments',
          body: 'Use a smooth, even 50,000 to 70,000 lux beam (Polaris or Vega) and dial output down on bright tissue rather than maxing out lux. Always use appropriate corneal protection during periocular lighting.',
        },
        {
          title: 'Consider ergonomics early if you run full ASC oculoplastic days',
          body: 'Hunching over the head of the bed for six or eight eyelid and strabismus cases accumulates real cervical strain. Deflected ergonomic prisms (Apollo) let you sit upright while viewing the orbit.',
        },
        {
          title: 'Decide on contacts vs built-in Rx if you split days with the microscope',
          body: `Comprehensive ophthalmologists who alternate between cataract microscope cases and oculoplastic closures often wear contact lenses so they can remove non-Rx loupes smoothly. Full-time oculoplastic surgeons benefit from crisp built-in carrier Rx (${usd(PRESCRIPTION_PRICE)}).`,
        },
      ],
    },
    procedureRows: [
      { procedure: 'Upper and lower blepharoplasty', magnification: '2.5x - 3.0x', distance: '350 - 420 mm, seated', pick: 'HeliosX Galileo 2.5x or HeliosX Galileo 3.0x' },
      { procedure: 'Levator resection and ptosis repair', magnification: '2.5x - 3.5x', distance: '350 - 420 mm, seated', pick: 'HeliosX Galileo 3.0x with Polaris light' },
      { procedure: 'External DCR and lacrimal canalicular repair', magnification: '3.5x - 4.0x', distance: '350 - 420 mm, seated', pick: 'HeliosX Apollo 4.0x with Vega light' },
      { procedure: 'Strabismus extraocular muscle surgery', magnification: '3.0x - 4.0x', distance: '350 - 420 mm, seated', pick: 'HeliosX Apollo 3.0x or HeliosX Galileo 3.5x' },
      { procedure: 'Orbital rim / floor fracture and lid reconstruction', magnification: '3.5x - 4.5x', distance: '360 - 440 mm, seated or standing', pick: 'HeliosX Kepler 4.0x with Vega light' },
      { procedure: 'Cataract, corneal, glaucoma, and vitreoretinal surgery', magnification: 'Ophthalmic microscope', distance: 'Fixed optical axis', pick: 'Operating microscope required; do not use loupes' },
    ],
    competitorName: 'Rep-sold ophthalmic / oculoplastic brands (Designs for Vision, Orascoptic, SurgiTel, ZEISS)',
    comparisonRows: [
      {
        feature: 'Published Galilean and ergonomic pricing',
        heliosx: `${priceRange('newton')} (Newton); ${priceRange('galileo')} (Galileo); ${priceRange('apollo')} (Apollo)`,
        other: 'Quote only; typically $1,900 - $3,000 Galilean, $2,800 - $4,200+ ergonomic',
      },
      {
        feature: 'All-day seated weight',
        heliosx: '35 - 37 g Galileo; 40 - 50 g Newton; 55 - 58.2 g Apollo ergonomic',
        other: '38 - 78 g across standard TTL frames',
      },
      {
        feature: 'Glare-controlled periocular lighting',
        heliosx: `Polaris (${luxText('polaris')}, 140 mm wide spot) from ${lightStart('polaris')}; Vega (${luxText('vega')}, 90 mm spot) from ${lightStart('vega')}`,
        other: 'Brand-matched LED lights typically $850 - $1,600+',
      },
      {
        feature: 'Short seated working distance',
        heliosx: 'Custom down to 300 mm (Galileo / Newton) or 280 mm (Kepler)',
        other: 'Custom per rep measurement',
      },
      {
        feature: 'Resident and ASOPRS fellow pricing',
        heliosx: `${TRAINEE_PERCENT_OFF}% off published prices for verified trainees`,
        other: 'Varies by program and rep',
      },
      {
        feature: 'Warranty and returns',
        heliosx: `Limited lifetime loupe warranty; ${LIGHT_WARRANTY_YEARS}-yr light warranty; 30-day free returns on non-Rx`,
        other: 'Brand-dependent warranties (often 1 - 5 yrs on lights)',
      },
    ],
    proofPoints: [
      'Featherlight 35 - 37 g Galilean optics built for short seated working distances.',
      `Direct published pricing from ${from('newton')}, ${TRAINEE_PERCENT_OFF}% off for ophthalmology trainees.`,
      'Custom PD and seated fit, duty-paid worldwide shipping, lifetime warranty.',
    ],
    sections: [
      section(
        'Strict boundary: extraocular loupes vs the ophthalmic operating microscope',
        'Ophthalmology has one of the clearest equipment boundaries in surgery. Intraocular procedures, including phacoemulsification cataract extraction, keratoplasty, trabeculectomy, tube shunts, and pars plana vitrectomy, require the coaxial retroillumination, depth optics, and 6x to 25x zoom of an ophthalmic operating microscope. Surgical loupes belong strictly to extraocular and periocular work: blepharoplasty, ptosis repair, ectropion and entropion correction, external dacryocystorhinostomy, punctal and canalicular laceration repair, strabismus muscle recessions, eyelid tumor reconstruction, and orbital fractures.',
        [
          'Periocular skin cancer closure and Mohs flap overlap: /dermatology-mohs-surgery-loupes.',
          'Endoscopic DCR and sinus-orbital overlap: /ent-otolaryngology-loupes.',
        ],
      ),
      section(
        '2.5x vs 3.0x vs 4.0x across eyelid, strabismus, and orbital cases',
        'Choose magnification based on whether you prioritize broad eyelid symmetry or deep lacrimal and orbital detail. For cosmetic and functional blepharoplasty or ptosis surgery, 2.5x to 3.0x Galilean (Galileo at 35 to 36 g, 150 to 170 mm field, 200 mm depth of field) shows the entire lid margin, tarsus, and orbital fat pads cleanly while keeping hand movements intuitive. For strabismus muscle surgery, canalicular intubation, and external DCR down beside the nasal bridge, 3.5x to 4.0x prismatic (Apollo or Kepler) sharpens 6-0 Vicryl scleral passes and mucosal flap sutures.',
        [
          '2.5x to 3.0x Galilean: Widest field and lightest frame for blepharoplasty, ptosis, chalazia, and minor lid trauma.',
          '3.5x to 4.0x prismatic: Flatter edge resolution for external DCR, canalicular repair, strabismus sutures, and orbital floor plates.',
        ],
      ),
      section(
        'Neck strain in oculoplastic surgery: published ASOPRS survey findings',
        'Operating seated at the head of the bed looks relaxed from across the room, yet leaning forward under loupes and headlamps for a full surgical schedule takes a measurable toll on the neck. In a survey of ophthalmic plastic surgeons published in Ophthalmic Plastic and Reconstructive Surgery (Sivak-Callcott et al., 2011, PMID 20859236), roughly 72.5% of respondents reported pain tied to operating, with surgical loupes and headlamps specifically identified as contributors to awkward, sustained neck postures. Switching from steep downward barrels to deflected ergonomic prisms (Apollo, 55 to 58.2 g) lets you keep your head near neutral while viewing the orbit cleanly.',
        [
          'In a 2024 randomized crossover trial of 19 surgeons (Fan et al., Front Public Health, PMID 38264242), ergonomic prismatic loupes significantly reduced head forward inclination (p < 0.001), neck muscle load (p < 0.05), and perceived neck discomfort (p < 0.01) without raising surgical errors (p = 0.628).',
          'Ergonomic prismatic options compared: /ergonomic-loupes.',
        ],
        'https://pubmed.ncbi.nlm.nih.gov/20859236/',
        'Sivak-Callcott JA et al. A survey study of occupational pain and injury in ophthalmic plastic surgeons. Ophthalmic Plast Reconstr Surg. 2011;27(1):28-32. PMID 20859236',
      ),
      section(
        'Seated working distance at the head of the bed',
        'Most oculoplastic and strabismus procedures happen seated at the head of the operating table with wrists resting on a wrist rest or the patient brow. That places your eyes 350 to 420 mm from the eyelid or medial canthus, shorter than typical standing general surgery distances. Galileo (300 to 580 mm fixed) and Newton (300 to 550 mm fixed) build easily down to 350 mm. Note that Apollo fixed ergonomic working distances start at 420 mm (420, 450, 500, or 550 mm); if you operate closer than 400 mm and want deflected ergonomics, Medusa adjusts smoothly from 300 to 600 mm.',
        [
          'How to measure seated working distance before ordering: /education/working-distance-for-loupes.',
          'Galilean vs prismatic optics explained: /education/galilean-vs-prismatic-loupes.',
        ],
      ),
      section(
        'Glare-free periocular lighting and orbital cavity illumination',
        'Eyelid surgery does not need blinding illumination; it needs even, neutral, shadow-free light that reveals tissue planes without bouncing harshly off wet conjunctiva, lacrimal probes, or corneal shields. Polaris (50,000 lux, 140 mm wide spot, 10 g head) lights the entire periorbital area evenly for blepharoplasty and ptosis repair. When you step down into an external DCR osteotomy or deep orbital floor fracture, Vega (70,000 lux, 90 mm tighter spot, 10 g head) puts bright coaxial light down the narrow bony funnel without adding noticeable front weight. For cordless minor-procedure clinic days, Nova wireless (50,000 lux, three 3-hour cells) skips the waist cable completely.',
        [
          `Polaris from ${lightStart('polaris')} (${lightBundledStart('polaris')} bundled at ${LIGHT_BUNDLE_PERCENT_OFF}% off); Vega from ${lightStart('vega')} (${lightBundledStart('vega')} bundled); ${LIGHT_WARRANTY_YEARS}-year warranty on all HeliosX lights.`,
          'Compare all lights by lux and spot width: /surgical-loupes-with-light and /product/lights.',
        ],
      ),
      section(
        'Direct pricing, residency stipends, and HeliosX online fitting',
        `Ophthalmology residents and ASOPRS fellows often spend their equipment budgets on lenses and indirect ophthalmoscopes before buying extraocular loupes, making $2,500 to $4,200 rep quotes tough to justify. HeliosX lists published prices directly online: Newton starts at ${from('newton')}, Galileo at ${from('galileo')}, Kepler at ${from('kepler')}, and Apollo at ${from('apollo')}, with ${TRAINEE_PERCENT_OFF}% off for verified residents and fellows via card, Affirm, or Klarna. HeliosX sells online only without hospital rep visits. If you prefer an in-person rep demo tray before buying, pick a rep-based brand. With HeliosX, we email a private measurement link right after checkout, specialists verify your pupillary and seated working distance before building your frame, and orders ship worldwide duty-paid in 7 to 14 business days with 30-day free returns on non-Rx pairs.`,
        [
          'Prescription carrier lenses vs contacts guide: /education/prescription-loupes-guide.',
          'Compare surgical loupe brands side by side: /best-surgical-loupe-brands.',
        ],
      ),
    ],
    recommendedProducts: ['Galileo', 'Apollo', 'Kepler', 'Newton'],
    faqs: [
      faq(
        'What magnification is best for blepharoplasty and ptosis repair?',
        'Most oculoplastic surgeons use 2.5x or 3.0x Galilean loupes (such as HeliosX Galileo at 35 to 36 g) for blepharoplasty and ptosis repair. That range keeps both eyelids and the brow margin in view for symmetry while clearly resolving levator fibers and fine 6-0 sutures.',
      ),
      faq(
        'Can you use surgical loupes for cataract or intraocular eye surgery?',
        'No. Cataract, corneal, glaucoma, and vitreoretinal procedures require the coaxial illumination, stability, and 6x to 25x optical zoom of an ophthalmic operating microscope. Ophthalmic loupes are strictly for extraocular, eyelid, lacrimal, strabismus, and orbital work.',
      ),
      faq(
        'What magnification works best for external DCR and strabismus surgery?',
        'Strabismus muscle surgery and external DCR typically sit at 3.0x to 4.0x. A 3.5x Galilean or 4.0x prismatic frame (Apollo or Kepler) sharpens scleral suture passes and lacrimal mucosal flaps without losing orbital landmarks.',
      ),
      faq(
        'How bright should a loupe light be for oculoplastic surgery?',
        `Start around 50,000 to 70,000 lux. Polaris (${luxText('polaris')}, 140 mm spot) gives soft, even light for eyelid procedures without glare, while Vega (${luxText('vega')}, 90 mm spot) reaches into deeper DCR and orbital floor approaches.`,
      ),
      faq(
        'My seated working distance is 370 mm. Which ergonomic loupe fits?',
        'Apollo fixed ergonomic working distances start at 420 mm. If your seated head-of-bed working distance measures under 400 mm and you want deflected ergonomic prisms, choose Medusa (adjustable 300 to 600 mm) or custom-fixed Galileo (300 to 580 mm).',
      ),
      faq(
        'How does HeliosX measure and fit oculoplastic loupes without a rep?',
        'HeliosX sells online only. After checkout, you receive an email link to submit your pupillary distance and your seated working distance measured at your stool and table height. Specialists check every measurement before building your pair (7 to 14 business days), and non-Rx pairs carry 30-day free returns.',
      ),
    ],
    dateModified: DATE_MODIFIED,
  },

  'spine-surgery-loupes': {
    title: 'Best Spine Surgery Loupes: Decompression & Fusion Guide (2027)',
    metaTitle: 'Best Spine Surgery Loupes: 2027 Clinical Buying Guide',
    description: `Orthopedic and neurosurgical spine loupe guide: 3.5x to 4.5x for ACDF, lumbar microdiscectomy, laminectomy, pedicle screw fusion, corridor lighting, and prices.`,
    heroKicker: 'Spine surgery loupes',
    compact: true,
    authorityAudience: 'spine surgeons',
    answer: `Most orthopedic and neurosurgical spine surgeons choose 3.5x to 4.5x prismatic loupes paired with a high-output coaxial LED light for lumbar laminectomy, ACDF, foraminotomy, and posterior decompression, stepping down to 2.5x or 3.5x only for wide multi-level pedicle screw instrumentation and moving to the operating microscope or exoscope for narrow tubular corridors and intradural pathology. Spine work runs through deep, shadowed channels where coaxial brightness and depth of field matter more than pushing magnification past 5.0x. HeliosX builds custom spine optics at published direct prices: Kepler conventional prismatic from ${from('kepler')}, Apollo ergonomic prismatic from ${from('apollo')}, and Medusa adjustable working distance ergonomic prismatic (300 to 600 mm across seated ACDF and standing fusion) from ${from('medusa')}, with ${TRAINEE_PERCENT_OFF}% off for verified spine fellows and residents, worldwide duty-paid shipping, and a limited lifetime warranty.`,
    intro: 'Spine surgery puts your visual target at the bottom of a deep, narrow bony corridor. Whether you are peeling ligamentum flavum off a compressed lumbar nerve root, seating an anterior cervical cage, or instrumenting a four-level posterior fusion, your loupes have to keep the canal floor bright and sharp without wrecking your own cervical spine.',
    why: {
      title: 'Two buying mistakes spine surgeons make most often',
      body: [
        'Chasing 5.5x or 6.0x magnification for routine laminectomy and decompression is the first mistake. Every step up in magnification cuts depth of field and darkens the bottom of the canal. At 4.0x prismatic, both the lamina edge and the underlying thecal sac stay simultaneously readable; at 6.0x, the dura blurs the instant you tilt your head 20 mm.',
        'Buying a fixed working distance without accounting for seated ACDF vs standing lumbar fusion is the second mistake. Sitting for an anterior cervical discectomy puts your eyes near 380 to 430 mm, while standing over a prone multi-level lumbar deformity pushes distance to 470 to 540 mm. Fixed-distance barrels force you to hunch or crane on whichever case type you did not measure for.',
      ],
    },
    specTable: {
      title: 'HeliosX spine surgery loupes: optical specs and published prices',
      lead: `Custom-built to your pupillary and working distance after checkout. Prices are in USD and include frame, worldwide duty-paid shipping, and a limited lifetime warranty. Built-in Rx lenses add ${usd(PRESCRIPTION_PRICE)}; verified spine fellows and residents receive ${TRAINEE_PERCENT_OFF}% off.`,
      columns: ['Model', 'Optics', 'Magnification', 'Field of view', 'Depth of field', 'Weight', 'Working distance', 'Price'],
      rows: [
        MODEL_ROWS.galileo(),
        MODEL_ROWS.kepler(),
        MODEL_ROWS.apollo(),
        MODEL_ROWS.medusa(),
        ['Rep-sold spine brands (typical quote)', 'Prismatic / Ergo', '3.5x - 5.0x', '55 - 85 mm', '60 - 100 mm', '55 - 90 g', 'Fixed per pair', '$2,800 - $4,900'],
      ],
      note: 'Medusa 4.0x weighs 56 g with an 80 mm field, 110 mm depth of field, and 300 to 600 mm working distance adjustment. Apollo 4.0x weighs 56 g at a fixed 420, 450, 500, or 550 mm working distance.',
    },
    quickPicks: {
      title: 'Match your spine schedule to a setup',
      rows: [
        {
          task: 'Mixed seated ACDF and standing posterior lumbar decompression / fusion',
          picks: [
            { label: 'Medusa 4.0x', href: '/product/medusa' },
            { label: 'Rigel 100k lux (10-hr pack)', href: '/product/lights' },
          ],
        },
        {
          task: 'Dedicated standing lumbar laminectomy and ACDF at one steady table height',
          picks: [
            { label: 'Apollo 4.0x', href: '/product/apollo' },
            { label: 'Sirius 150k lux light', href: '/product/lights' },
          ],
        },
        {
          task: 'High-volume microdiscectomy and foraminotomy on direct conventional prismatic optics',
          picks: [
            { label: 'Kepler 4.0x', href: '/product/kepler' },
            { label: 'Rigel 100k lux light', href: '/product/lights' },
          ],
        },
        {
          task: 'Deformity, multi-level posterior spinal fusion, and pedicle screw instrumentation',
          picks: [
            { label: 'Galileo 3.0x - 3.5x', href: '/product/galileo' },
            { label: 'Apollo 3.0x', href: '/product/apollo' },
          ],
        },
        {
          task: 'Already own spine loupes and want maximum deep-corridor light without a belt pack',
          picks: [{ label: 'Canopus XL / Arcturus headlight', href: '/product/lights' }],
        },
      ],
    },
    tips: {
      title: 'Six checks before ordering spine surgery loupes',
      items: [
        {
          title: 'Prioritize depth of field inside a deep lumbar wound',
          body: 'High-BMI lumbar exposures sit 80 to 120 mm below the skin edges. A 4.0x prismatic frame with generous depth of field (110 mm on Medusa 4.0x) keeps both the facet ledge and nerve-root axilla legible without bobbing your head.',
        },
        {
          title: 'Pair 4.0x loupes with 100,000 to 150,000 lux coaxial light',
          body: 'At the bottom of a lumbar laminectomy or cervical disc space, light runs out before magnification does. Use a tight 95 mm or adjustable spot so light penetrates the retractor blades rather than reflecting off them.',
        },
        {
          title: 'Measure both your seated ACDF height and standing fusion height',
          body: 'Check the difference in millimeters with a tape measure in your real OR shoes. If seated and standing heights differ by more than 60 mm, adjustable working distance stops you from slumping on half your cases.',
        },
        {
          title: 'Respect the microscope boundary for tubular and intradural cases',
          body: 'Magnifying loupes with a bright headlight handle open microdiscectomy and decompression well, yet narrow 18 mm MIS tubes, deep cervical osteophytes, and intradural pathology still favor the operating microscope or exoscope.',
        },
        {
          title: 'Use a corded 10-hour battery pack for multi-level fusions',
          body: 'Multi-level posterior fusions and deformity cases run four to seven hours. A corded 10-hour belt pack under your sterile gown eliminates breaking sterility to swap short-lived wireless cells.',
        },
        {
          title: 'Protect your own cervical spine early in fellowship',
          body: 'Spine surgeons see cervical disc disease every day in clinic and suffer from it themselves at high rates. Deflected ergonomic prisms drop forward neck flexion dramatically compared with conventional downward barrels.',
        },
      ],
    },
    procedureRows: [
      { procedure: 'ACDF and anterior cervical foraminotomy', magnification: '3.5x - 4.5x', distance: '380 - 450 mm, seated or standing', pick: 'HeliosX Medusa 4.0x or HeliosX Apollo 4.0x' },
      { procedure: 'Open lumbar microdiscectomy', magnification: '4.0x - 4.5x', distance: '400 - 480 mm, standing or seated', pick: 'HeliosX Medusa 4.0x with Sirius light (microscope where indicated)' },
      { procedure: 'Posterior lumbar / thoracic laminectomy', magnification: '3.5x - 4.0x', distance: '430 - 500 mm, standing', pick: 'HeliosX Apollo 4.0x or HeliosX Kepler 4.0x' },
      { procedure: 'Posterior spinal fusion and pedicle screw placement', magnification: '2.5x - 3.5x', distance: '460 - 540 mm, standing', pick: 'HeliosX Galileo 3.0x or HeliosX Medusa 3.0x' },
      { procedure: 'Narrow MIS tubular corridor and intradural work', magnification: 'Microscope / exoscope', distance: 'Fixed optical axis', pick: 'Loupes for exposure and closure; remove for microscope' },
    ],
    competitorName: 'Rep-sold spine brands (ZEISS, Designs for Vision, Orascoptic, SurgiTel)',
    comparisonRows: [
      {
        feature: 'Published prismatic pricing',
        heliosx: `${priceRange('kepler')} (Kepler); ${priceRange('apollo')} (Apollo); ${priceRange('medusa')} (Medusa)`,
        other: 'Quote only; typically $2,800 - $4,900 for loupes alone, $3,800 - $6,000 with light',
      },
      {
        feature: 'Seated ACDF + standing fusion range',
        heliosx: 'Medusa adjusts 300 - 600 mm on one frame',
        other: 'Fixed to one working distance per pair',
      },
      {
        feature: 'Deep-corridor coaxial lighting',
        heliosx: `Rigel (${luxText('rigel')}) from ${lightStart('rigel')}; Sirius (${luxText('sirius')}, adjustable spot) from ${lightStart('sirius')}; Canopus headlight (${luxText('canopus')}) ${lightStart('canopus')}`,
        other: 'Brand-matched LED lights and headlights typically $1,000 - $2,000+',
      },
      {
        feature: 'Frame weight on multi-level fusions',
        heliosx: '35 - 37 g Galileo; 55 - 65 g Apollo / Medusa ergonomic; 68 - 85 g Kepler',
        other: '55 - 90 g depending on frame vs headband',
      },
      {
        feature: 'Spine fellow and resident discount',
        heliosx: `${TRAINEE_PERCENT_OFF}% off published prices for verified fellows and residents`,
        other: 'Varies by local rep and fellowship contract',
      },
      {
        feature: 'Warranty and returns',
        heliosx: `Limited lifetime loupe warranty; ${LIGHT_WARRANTY_YEARS}-yr light warranty; 30-day free returns on non-Rx`,
        other: 'Brand-dependent warranties (often 1 - 5 yrs on lights)',
      },
    ],
    proofPoints: [
      'Deep-corridor 4.0x prismatic clarity with 110 mm depth of field on Medusa.',
      `Prismatic models from ${from('kepler')}, ${TRAINEE_PERCENT_OFF}% off for spine fellows and residents.`,
      'Custom built to your spine posture, duty-paid worldwide shipping, lifetime warranty.',
    ],
    sections: [
      section(
        '3.0x vs 3.5x vs 4.0x across ACDF, laminectomy, and posterior fusion',
        'Magnification needs shift across a spine schedule. Wide posterior spinal fusion, deformity correction, and pedicle screw placement benefit from 2.5x to 3.5x so you keep multiple motion segments, transverse processes, and bony landmarks in view simultaneously. Once decompression starts, peeling thickened ligamentum flavum away from the dura or checking a cervical uncovertebral osteophyte rewards 4.0x prismatic clarity. On Kepler 4.0x (75 mm field, 80 mm depth) and Medusa 4.0x (80 mm field, 110 mm depth), nerve-root sleeves, epidural veins, and dural edges stay sharp without the tunnel vision of 6.0x barrels.',
        [
          '2.5x to 3.5x Galilean (Galileo): Wide multi-level exposure, pedicle screw instrumentation, and osteotomies.',
          '4.0x ergonomic prismatic (Apollo or Medusa): Primary decompression power for laminectomy, ACDF, foraminotomy, and dural repair.',
          'For cranial neurosurgery openings, shunts, and skull-base work, see /neurosurgery-loupes. For open limb trauma and arthroplasty, see /orthopedic-surgery-loupes.',
        ],
      ),
      section(
        'Lumbar microdiscectomy: loupes plus headlight vs the operating microscope',
        'Both loupes with a coaxial headlight and the operating microscope remain standard tools in modern spine surgery, with clear clinical boundaries. A StatPearls clinical reference on lumbar microdiscectomy (Dowling et al., 2023, PMID 32310444) notes that magnifying loupes with a headlight are an accepted route where a microscope is not used, while favoring the microscope when available. In a consecutive single-surgeon series of 102 patients undergoing single-level lumbar microdiscectomy and microdecompression (51 loupes vs 51 microscope; Kumar et al., 2012, PMID 22456685), the microscope cohort achieved significantly better functional recovery and earlier return to preprolapse function (p < 0.05). Loupes win on rapid setup, open decompression agility, and wide fusion exposure; roll in the microscope or exoscope for narrow MIS tubes, deep cervical cord compression, and intradural lesions.',
        [
          'Never try to peer through loupes into microscope oculars; have your circulator lift your loupes off before docking the microscope.',
          'Keep contacts or backup prescription glasses in the OR if your loupes carry built-in Rx.',
        ],
        'https://pubmed.ncbi.nlm.nih.gov/22456685/',
        'Kumar SS et al. Magnifying loupes versus microscope for microdiscectomy and microdecompression. J Spinal Disord Tech. 2012;25(8):E235-9. PMID 22456685',
      ),
      section(
        'Work-related neck pain in spine surgeons: AO Spine data and ergonomic prisms',
        'Spine surgeons spend hours peering straight down into bony channels, and international survey data reflect that physical load. In a cross-sectional AO Spine survey of 411 spine surgeons published in Global Spine Journal (Abolfotouh et al., 2024, PMID 36564909), the 1-year prevalence of work-related neck pain reached 66.7%. Conventional downward-angled loupes force sustained cervical hyperflexion to align your line of sight down a laminectomy retractor. Deflected ergonomic prismatic loupes redirect the optical axis downward so your head stays upright over deep spinal channels.',
        [
          'In a 2024 randomized crossover trial of 19 surgeons (Fan et al., Front Public Health, PMID 38264242), prismatic loupes cut forward head inclination (p < 0.001), lowered cervical erector spinae and upper trapezius strain (p < 0.05), and reduced perceived neck discomfort (p < 0.01) without affecting surgical errors (p = 0.628).',
          'Ergonomic prismatic loupes compared: /ergonomic-loupes.',
        ],
        'https://pubmed.ncbi.nlm.nih.gov/36564909/',
        'Abolfotouh SM et al. Epidemiology of Work-Related Neck Pain Among Spine Surgeons. Global Spine J. 2024;14(5):1515-1523. PMID 36564909',
      ),
      section(
        'Deep tubular and bony-corridor coaxial lighting',
        'In spine surgery, light runs out before magnification does. Ceiling lamps sit behind your shoulders and strike the outer lip of a self-retaining retractor or tubular port, leaving the intervertebral disc space dark. Coaxial illumination mounted on your frame bridge shoots light straight down the visual path between retractor blades. Rigel (100,000 lux, 95 mm spot, 11 g head) handles routine lumbar and cervical decompressions; Sirius (150,000 lux, 12 g head, adjustable spot) tightens the beam down narrow corridors without blowing out retractor walls. Pair either light with a 10-hour extended belt pack under your sterile gown so you finish long instrumented fusions with zero battery swaps.',
        [
          `Rigel from ${lightStart('rigel')} (${lightBundledStart('rigel')} bundled at ${LIGHT_BUNDLE_PERCENT_OFF}% off); Sirius from ${lightStart('sirius')} (${lightBundledStart('sirius')} bundled); ${LIGHT_WARRANTY_YEARS}-year warranty on all HeliosX lights.`,
          `Band-mounted headlights (Canopus at ${luxText('canopus')}, Canopus XL with top strap, or Arcturus at ${luxText('arcturus')} up to 12 hrs) offer high-output corridor light with no waist cord.`,
          'Compare all OR lights and headlights: /surgical-loupes-with-light and /product/lights.',
        ],
      ),
      section(
        'Seated ACDF vs standing lumbar fusion working distance',
        'Table height and patient positioning change constantly across spine cases. Sitting for a single-level ACDF or lumbar microdiscectomy drops eye-to-disc distance to 380 to 440 mm. Standing over a Jackson table for a prone posterior lumbar interbody fusion or thoracic deformity stretches that distance to 460 to 540 mm. When your schedule splits evenly between both postures, HeliosX Medusa adjusts working distance from 300 to 600 mm on one frame. If you operate consistently at one table height, Apollo fixes at 420, 450, 500, or 550 mm at 55 to 58.2 g.',
        [
          'How to measure working distance accurately: /education/working-distance-for-loupes.',
          'TTL frames vs flip-up hinges on long fusions: /ttl-vs-flip-up-loupes.',
          'Built-in Rx lenses vs contacts guide: /education/prescription-loupes-guide.',
        ],
      ),
      section(
        'Spine fellowship stipends, direct pricing, and HeliosX online fitting',
        `Orthopedic and neurosurgical spine fellows often upgrade from resident 2.5x Galilean pairs right before fellowship, only to encounter $3,800 to $6,000 rep quotes for prismatic loupes with a high-output headlight. HeliosX publishes every model price directly online: Kepler starts at ${from('kepler')}, Apollo and Medusa start at ${from('apollo')}, and verified fellows and residents get ${TRAINEE_PERCENT_OFF}% off via card, Affirm, or Klarna. HeliosX sells online only and does not send reps to hospitals. If you want an in-hospital rep demo tray before buying, choose a rep-fitted brand. When you order from HeliosX, we send a private measurement link after checkout, optical specialists verify your pupillary and working distance before lenses are set, and custom pairs ship worldwide duty-paid in 7 to 14 business days with 30-day free returns on non-Rx orders.`,
        [
          'Compare surgical loupe brands side by side: /best-surgical-loupe-brands.',
          'Galilean vs prismatic optics explained: /education/galilean-vs-prismatic-loupes.',
        ],
      ),
    ],
    recommendedProducts: ['Medusa', 'Apollo', 'Kepler', 'Galileo'],
    faqs: [
      faq(
        'What magnification do most spine surgeons wear for laminectomy and ACDF?',
        'Most orthopedic and neurosurgical spine surgeons wear 3.5x or 4.0x prismatic loupes for laminectomy, ACDF, and foraminotomy. That power clearly resolves ligamentum flavum edges, nerve-root sleeves, and dural tears while keeping enough depth of field inside a deep lumbar canal.',
      ),
      faq(
        'Should I choose 4.0x or 5.0x for lumbar microdiscectomy?',
        'Start at 4.0x prismatic (such as HeliosX Medusa 4.0x with 110 mm depth of field) unless you already love tight 5.0x optics. At 5.0x and above, depth of field shrinks to 70 to 80 mm and small head movements blur the floor of a deep incision.',
      ),
      faq(
        'How do I pick a working distance if I sit for ACDF and stand for lumbar fusion?',
        `Measure both positions in OR shoes at real table height. If the gap exceeds 60 mm, choose an adjustable working distance loupe like HeliosX Medusa (300 to 600 mm, from ${from('medusa')}) so one pair focuses sharply in both postures.`,
      ),
      faq(
        'What light output is needed for deep lumbar and tubular spine corridors?',
        `At 4.0x magnification down a deep lumbar wound, aim for 100,000 to 150,000 lux coaxial light. HeliosX Rigel (${luxText('rigel')}, 11 g head) and Sirius (${luxText('sirius')}, adjustable spot, 12 g head) both offer 10-hour corded packs for full fusion days.`,
      ),
      faq(
        'Do I still need an operating microscope if I buy 4.5x spine loupes?',
        'Yes, for specific cases. Loupes with a bright headlight handle open decompression, ACDF, and fusion quickly, yet narrow MIS tubular corridors, deep anterior cervical osteophytes, and intradural pathology still favor an operating microscope or exoscope.',
      ),
      faq(
        'How does HeliosX fit custom spine loupes without a hospital rep?',
        'HeliosX sells online only without hospital rep visits. After checkout, you receive an email link to submit your pupillary distance and real operating working distance. Our specialists verify the specs before building your frame (7 to 14 business days), and non-Rx orders carry 30-day free returns.',
      ),
    ],
    dateModified: DATE_MODIFIED,
  },

  'hand-surgery-loupes': {
    title: 'Best Hand Surgery Loupes: Tendon, Nerve & Table Guide (2027)',
    metaTitle: 'Best Hand Surgery Loupes: Tendon & Nerve Guide (2027)',
    description: `Hand surgeon guide to 3.5x to 5.0x loupes for flexor tendon, carpal tunnel, digital nerve, and Dupuytren cases, seated hand-table WD, lighting, and prices.`,
    heroKicker: 'Hand surgery loupes',
    compact: true,
    authorityAudience: 'hand surgeons',
    answer: `Most orthopedic and plastic hand surgeons choose 3.5x to 4.5x prismatic loupes for flexor and extensor tendon repair, Dupuytren fasciectomy, cubital tunnel, and digital nerve coaptation, stepping to 2.5x or 3.5x Galilean for high-volume carpal tunnel and trigger finger releases and moving to the operating microscope for digital replantation and sub-1 mm microvascular anastomoses. Almost every hand case is done seated at a short 350 to 420 mm hand-table distance, which makes frame balance and neck angle decisive over a full ambulatory surgery day. HeliosX builds custom hand-table optics at published direct prices: Galileo Galilean (35 to 37 g) from ${from('galileo')}, Kepler conventional prismatic (4.0x to 6.0x) from ${from('kepler')}, Apollo ergonomic prismatic from ${from('apollo')}, and Medusa adjustable working distance ergonomic prismatic (300 to 600 mm, ideal for short seated hand tables) from ${from('medusa')}, with ${TRAINEE_PERCENT_OFF}% off for verified hand fellows and residents, worldwide duty-paid shipping, and a limited lifetime warranty.`,
    intro: 'Hand surgery packs dense neurovascular anatomy into a tiny seated field. In one outpatient surgery block you can release a carpal tunnel, dissect a spiraling digital nerve out of a Dupuytren cord, suture a Zone II flexor digitorum profundus tendon, and repair a lacerated radial digital nerve with 9-0 nylon. Sitting still over a hand table for six to eight hours exposes any mistake in working distance, weight, or neck tilt quickly.',
    why: {
      title: 'Two buying mistakes hand surgeons make at the hand table',
      body: [
        'Measuring working distance while standing or sitting upright at a clinic desk instead of your actual hand table is the first mistake. Most hand surgeons operate seated at 350 to 420 mm with forearms resting directly on the hand table. Ordering a 450 mm pair forces you to pull your head backward all day just to bring a digital nerve into focus.',
        'Buying a single 2.5x Galilean pair and expecting it to handle digital nerve and artery repair is the second mistake. While 2.5x or 3.0x Galilean breezes through trigger finger and carpal tunnel releases, fascicular alignment on a 1.5 mm digital nerve or 8-0 to 9-0 epineurial suturing calls for 3.5x to 5.0x prismatic clarity.',
      ],
    },
    specTable: {
      title: 'HeliosX hand surgery loupes: optical specs and published prices',
      lead: `Built to your custom seated hand-table working distance and pupillary distance after checkout. Prices are in USD and include frame, worldwide duty-paid shipping, and a limited lifetime warranty. Built-in Rx lenses add ${usd(PRESCRIPTION_PRICE)}; verified hand fellows and residents receive ${TRAINEE_PERCENT_OFF}% off.`,
      columns: ['Model', 'Optics', 'Magnification', 'Field of view', 'Depth of field', 'Weight', 'Working distance', 'Price'],
      rows: [
        MODEL_ROWS.galileo(),
        MODEL_ROWS.kepler(),
        MODEL_ROWS.apollo(),
        MODEL_ROWS.medusa(),
        ['Rep-sold hand surgery brands (typical quote)', 'Prismatic / Ergo', '3.5x - 5.0x', '55 - 90 mm', '65 - 105 mm', '50 - 85 g', 'Fixed per pair', '$2,500 - $4,600'],
      ],
      note: 'Kepler builds down to 280 mm and Medusa adjusts smoothly from 300 to 600 mm, covering short 350 to 400 mm seated hand tables. Apollo fixed working distances start at 420 mm.',
    },
    quickPicks: {
      title: 'Match your hand surgery list to a setup',
      rows: [
        {
          task: 'Short seated hand table (350 - 410 mm) across tendon, nerve, and Dupuytren cases with upright neck',
          picks: [
            { label: 'Medusa 4.0x', href: '/product/medusa' },
            { label: 'Vega 70k lux light', href: '/product/lights' },
          ],
        },
        {
          task: 'Taller seated hand table (420 - 450 mm), dedicated tendon, nerve, and wrist lists',
          picks: [
            { label: 'Apollo 4.0x', href: '/product/apollo' },
            { label: 'Vega 70k lux light', href: '/product/lights' },
          ],
        },
        {
          task: 'Digital nerve, digital artery, and fine 8-0 to 9-0 fascicular repair at entry prismatic pricing',
          picks: [
            { label: 'Kepler 4.0x - 5.0x', href: '/product/kepler' },
            { label: 'Rigel 100k lux light', href: '/product/lights' },
          ],
        },
        {
          task: 'High-volume WALANT carpal tunnel, trigger finger, De Quervain, and minor clinic hand lists',
          picks: [
            { label: 'Galileo 3.0x - 3.5x', href: '/product/galileo' },
            { label: 'Nova wireless light', href: '/product/lights' },
          ],
        },
      ],
    },
    tips: {
      title: 'Six checks before ordering hand surgery loupes',
      items: [
        {
          title: 'Measure seated at your real hand table, forearms resting',
          body: 'Sit on your normal rolling stool with your wrists resting at hand-table height and have a colleague measure from your eye to the palm. Most hand surgeons fall between 350 and 420 mm.',
        },
        {
          title: 'Check minimum working distance on ergonomic models',
          body: 'Fixed-distance Apollo starts at 420 mm. If your seated hand-table measurement sits at 360 to 400 mm and you want deflected ergonomic prisms, choose Medusa (300 to 600 mm adjustable) or Kepler (280 to 600 mm fixed).',
        },
        {
          title: 'Pick 3.5x to 4.5x if you want one pair for everything short of replants',
          body: 'A single 4.0x prismatic frame handles Zone II flexor tendon core and epitendinous sutures, Dupuytren neurovascular dissection, and digital nerve repairs while remaining comfortable for cubital tunnel releases.',
        },
        {
          title: 'Keep a clear boundary for digital replantation',
          body: 'Loupes at 4.0x to 5.0x cover digital nerve coaptation and larger arterial repairs cleanly, yet digital replantation, distal fingertip revascularization, and 10-0 microvascular anastomoses still belong under the operating microscope.',
        },
        {
          title: 'Match battery style to turnover speed',
          body: 'High-volume ambulatory carpal tunnel and trigger finger blocks (15 to 45 minute cases) pair neatly with wireless Nova (three 3-hour cells swapped between cases). Long trauma reconstructions and brachial plexus work favor a corded 6-hour or 10-hour belt pack.',
        },
        {
          title: 'Use a tight spot light to avoid glare off white drapes',
          body: 'Hand fields are tiny and surrounded by bright surgical drapes. A focused 90 mm spot (Vega at 70,000 lux) or adjustable spot (Sirius at 150,000 lux) illuminates the tendon sheath without bouncing harsh glare back into your eyes.',
        },
      ],
    },
    procedureRows: [
      { procedure: 'Carpal tunnel, trigger finger, and De Quervain release', magnification: '2.5x - 3.5x', distance: '360 - 420 mm, seated', pick: 'HeliosX Galileo 3.0x or HeliosX Galileo 3.5x' },
      { procedure: 'Flexor and extensor tendon repair (Zone II)', magnification: '3.5x - 4.0x', distance: '350 - 420 mm, seated', pick: 'HeliosX Medusa 4.0x or HeliosX Apollo 4.0x' },
      { procedure: 'Dupuytren fasciectomy and cubital tunnel release', magnification: '3.5x - 4.0x', distance: '350 - 420 mm, seated', pick: 'HeliosX Medusa 4.0x with Vega light' },
      { procedure: 'Digital nerve and radial / ulnar artery repair (8-0 to 9-0)', magnification: '4.0x - 5.0x', distance: '350 - 410 mm, seated', pick: 'HeliosX Kepler 5.0x or HeliosX Medusa 5.0x' },
      { procedure: 'Digital replantation and sub-1 mm microvascular anastomosis', magnification: 'Operating microscope', distance: 'Fixed optical axis', pick: 'Microscope required; loupes for preparation and debridement' },
    ],
    competitorName: 'Rep-sold hand surgery brands (Designs for Vision, Orascoptic, SurgiTel, ZEISS)',
    comparisonRows: [
      {
        feature: 'Published prismatic pricing',
        heliosx: `${priceRange('kepler')} (Kepler); ${priceRange('apollo')} (Apollo); ${priceRange('medusa')} (Medusa)`,
        other: 'Quote only; typically $2,500 - $4,600 for loupes alone, $3,400 - $5,600 with light',
      },
      {
        feature: 'Short seated hand-table working distance',
        heliosx: 'Kepler down to 280 mm; Galileo / Medusa down to 300 mm; Apollo from 420 mm',
        other: 'Custom fixed working distance per pair',
      },
      {
        feature: 'Focused hand-table lighting',
        heliosx: `Vega (${luxText('vega')}, 90 mm spot) from ${lightStart('vega')}; Sirius (${luxText('sirius')}, adjustable spot) from ${lightStart('sirius')}; wireless Nova ${lightStart('nova')}`,
        other: 'Brand-matched LED lights typically $900 - $1,700+',
      },
      {
        feature: 'Weight over full ASC hand days',
        heliosx: '35 - 37 g Galileo; 55 - 65 g Apollo / Medusa ergonomic; 68 - 85 g Kepler',
        other: '45 - 85 g across Galilean and prismatic lines',
      },
      {
        feature: 'Hand fellowship discount',
        heliosx: `${TRAINEE_PERCENT_OFF}% off published prices for verified hand fellows and residents`,
        other: 'Varies by rep and fellowship program',
      },
      {
        feature: 'Warranty and returns',
        heliosx: `Limited lifetime loupe warranty; ${LIGHT_WARRANTY_YEARS}-yr light warranty; 30-day free returns on non-Rx`,
        other: 'Brand-dependent warranties (often 1 - 5 yrs on lights)',
      },
    ],
    proofPoints: [
      'Custom seated 350 - 420 mm hand-table optics with ergonomic neck alignment.',
      `Prismatic models from ${from('kepler')}, ${TRAINEE_PERCENT_OFF}% off for hand fellows and residents.`,
      'Published direct pricing, duty-paid worldwide shipping, limited lifetime warranty.',
    ],
    sections: [
      section(
        'Magnification across tendon, nerve, tunnel, and Dupuytren cases',
        'Hand surgery splits cleanly into two optical tiers. High-volume compression neuropathies and soft-tissue releases, including carpal tunnel, trigger finger, ganglion excision, and De Quervain release, run smoothly in 2.5x to 3.5x Galilean (Galileo at 35 to 37 g, 110 to 170 mm field). Once you dissect neurovascular bundles wrapped around Dupuytren cords, repair Zone II flexor tendons with 4-0 core and 6-0 epitendinous sutures, or coapt a digital nerve with 8-0 to 9-0 nylon, 4.0x to 5.0x prismatic optics deliver sharper edge definition and cleaner fascicular alignment.',
        [
          '2.5x to 3.5x Galilean (Galileo): Fast orientation for WALANT clinic lists, carpal tunnel, trigger finger, and wrist trauma.',
          '4.0x ergonomic prismatic (Medusa or Apollo): All-around hand-table workhorse covering flexor tendons, Dupuytren cords, and cubital tunnel.',
          '5.0x prismatic (Kepler or Medusa): Fine digital nerve, digital artery, and pedicled flap dissection.',
          'Related specialty guides: /orthopedic-surgery-loupes and /education/best-loupes-for-plastic-surgery.',
        ],
      ),
      section(
        'Seated hand-table working distance: why 350 to 420 mm changes your model pick',
        'Working distance at a seated hand table runs noticeably shorter than standing abdominal or orthopedic surgery. With your stool rolled close and both forearms supported on the table, eye-to-palm distance typically lands between 350 and 420 mm. Checking each model minimum working distance saves you from ordering an uncomfortable stretch. Kepler builds down to 280 mm and Galileo builds down to 300 mm. If you want deflected ergonomic prisms, pay close attention to your number: Apollo fixed working distances start at 420 mm (420, 450, 500, or 550 mm), while Medusa adjusts from 300 to 600 mm, fitting short 350 to 400 mm hand tables and standing shoulder or elbow cases on one pair.',
        [
          'Step-by-step seated measurement guide: /education/working-distance-for-loupes.',
          'Galilean vs prismatic optics compared: /education/galilean-vs-prismatic-loupes.',
        ],
      ),
      section(
        'Neck pain in hand surgery: AAHS survey findings and ergonomic optics',
        'Sitting hunched over a hand table for eight straight cases concentrates static load right across the cervical spine. In an American Association for Hand Surgery survey published in Hand ("Fixing Hands, Breaking Backs", Tarabishy et al., 2024, PMID 36278421), 71.9% of hand surgeons attributed musculoskeletal discomfort directly to their profession. Neck pain over the prior year hit 59.4% of respondents, making the neck the single most common symptomatic region, and 28.1% reported acute neck discomfort within the prior week. Deflected ergonomic prisms let you view the hand table straight down while keeping your head upright.',
        [
          'In a 2024 randomized crossover trial of 19 surgeons (Fan et al., Front Public Health, PMID 38264242), prismatic loupes cut forward head tilt (p < 0.001), reduced neck and upper trapezius muscle load (p < 0.05), and lowered perceived neck discomfort (p < 0.01) with no rise in error rates (p = 0.628).',
          'Compare ergonomic prismatic frames: /ergonomic-loupes.',
        ],
        'https://pubmed.ncbi.nlm.nih.gov/36278421/',
        'Tarabishy SP et al. Fixing Hands, Breaking Backs: The Ergonomics and Physical Detriment of the Hand Surgeon. Hand (N Y). 2024. PMID 36278421',
      ),
      section(
        'Loupes vs the operating microscope for digital replantation',
        'Experienced hand surgeons handle most digital nerve coaptations and palmar arch repairs cleanly in 4.0x to 5.0x prismatic loupes. However, true digital replantation, distal fingertip revascularization, 10-0 venous anastomoses, and free functional muscle transfers remain operating microscope territory. High-magnification loupes (6.0x to 8.5x) narrow depth of field to 40 mm and magnify slight tremor, whereas a table-mounted microscope stabilizes optics at 10x to 25x. Use loupes for rapid debridement, bony fixation, and tendon repair, then have the circulator lift them off when the microscope rolls over the hand table.',
        [
          'Microvascular optics boundary explained: /loupes-for-microsurgery.',
          'If your loupes carry built-in Rx lenses, keep contacts or regular glasses ready for microscope replant cases: /education/prescription-loupes-guide.',
        ],
      ),
      section(
        'Tight-spot hand-table illumination and wireless turnover',
        'A palm or finger incision is only a few centimeters wide and sits under bright white surgical drapes. Wide flood beams scatter glare off the drapes while failing to reach deep inside a flexor tendon sheath or Guyon canal. Vega (70,000 lux, 90 mm spot, 10 g head) matches 3.0x to 4.0x hand work with tight focus and negligible bridge weight. For 5.0x digital nerve work or deep forearm trauma, Rigel (100,000 lux, 95 mm spot) or Sirius (150,000 lux, adjustable spot) sharpens contrast inside shadowed sheaths. On rapid outpatient WALANT or carpal tunnel days, wireless Nova (50,000 lux, 29 g, three 3-hour cells) cuts the waist cord cleanly between short cases.',
        [
          `Vega from ${lightStart('vega')} (${lightBundledStart('vega')} bundled at ${LIGHT_BUNDLE_PERCENT_OFF}% off); Rigel from ${lightStart('rigel')} (${lightBundledStart('rigel')} bundled); wireless Nova ${lightStart('nova')}; ${LIGHT_WARRANTY_YEARS}-year warranty on all HeliosX lights.`,
          'Compare all loupe lights and headlights: /surgical-loupes-with-light and /product/lights.',
        ],
      ),
      section(
        'Hand fellowship pricing and how HeliosX online fitting works',
        `Orthopedic and plastic hand fellows commonly upgrade from resident 2.5x loupes right at fellowship start, where rep-sold 4.0x prismatic kits with lights routinely hit $3,400 to $5,600. HeliosX publishes full prices online: Galileo starts at ${from('galileo')}, Kepler at ${from('kepler')}, and Apollo and Medusa at ${from('apollo')}, with ${TRAINEE_PERCENT_OFF}% off for verified fellows and residents via card, Affirm, or Klarna. HeliosX sells online only and does not send reps to hospitals. If you want a rep to bring demo frames to your hand clinic before buying, choose a rep-based brand. With HeliosX, we email a private measurement link right after checkout, our specialists check your pupillary and seated hand-table distance before assembly, and custom pairs ship worldwide duty-paid in 7 to 14 business days with 30-day free returns on non-Rx pairs.`,
        [
          'Compare all major surgical loupe brands: /best-surgical-loupe-brands.',
          'Worldwide Delivered Duty Paid (DDP) shipping and limited lifetime loupe warranty included.',
        ],
      ),
    ],
    recommendedProducts: ['Medusa', 'Apollo', 'Kepler', 'Galileo'],
    faqs: [
      faq(
        'What magnification do most hand surgeons use for tendon and nerve repair?',
        'Most hand surgeons use 3.5x or 4.0x prismatic loupes for flexor tendon repair, Dupuytren fasciectomy, and cubital tunnel surgery, stepping up to 4.5x or 5.0x for digital nerve and digital artery repairs using 8-0 or 9-0 suture.',
      ),
      faq(
        'What is the typical seated working distance at a hand table?',
        'Most hand surgeons measure between 350 and 420 mm when seated on a stool with forearms resting on the hand table. Measure in your real seated posture before ordering, because a 450 mm standing measurement will feel too far away.',
      ),
      faq(
        'Which ergonomic loupe works if my hand-table working distance is 370 mm?',
        `Choose HeliosX Medusa (from ${from('medusa')}), which adjusts working distance smoothly from 300 to 600 mm. Fixed-distance Apollo starts at 420 mm, so Medusa is the right ergonomic prismatic fit for shorter 350 to 410 mm hand tables.`,
      ),
      faq(
        'Can 5.0x or 6.0x loupes replace a microscope for digital replantation?',
        'No. While 4.0x to 5.0x loupes handle digital nerve coaptation and palmar arterial repairs well, digital replantation and sub-1 mm 10-0 microvascular anastomoses still belong under a stabilized operating microscope.',
      ),
      faq(
        'Should I buy a wireless or corded light for ambulatory hand surgery?',
        `For high-turnover outpatient carpal tunnel, trigger finger, and WALANT hand lists (15 to 45 minutes per case), wireless Nova (${luxText('nova')}, three 3-hour cells) keeps you cord-free. For multi-hour trauma reconstructions or higher 4.0x to 5.0x power, choose corded Vega (${luxText('vega')}) or Rigel (${luxText('rigel')}).`,
      ),
      faq(
        'How does HeliosX measure and fit custom hand surgery loupes without a rep?',
        'HeliosX sells online only without hospital rep visits. After checkout, we email a measurement link where you submit your pupillary distance and seated hand-table working distance. Specialists confirm the numbers before building your pair (7 to 14 business days), and non-Rx orders carry 30-day free returns.',
      ),
    ],
    dateModified: DATE_MODIFIED,
  },
}
