import { NextResponse } from 'next/server'

import { HEADLIGHTS, LIGHTS, LIGHT_WARRANTY_YEARS, lightFrom } from '@/lib/lights'
import { llmsNameNote, llmsSummary } from '@/lib/llms-facts'
import {
  LIGHT_BUNDLE_PERCENT_OFF,
  PRESCRIPTION_PRICE,
  TRAINEE_PERCENT_OFF,
  magnificationPriceByProduct,
} from '@/lib/pricing'
import { siteUrl, supportEmail } from '@/lib/seo'

export const dynamic = 'force-static'

const usd = (n: number) => `$${n.toLocaleString('en-US')}`

const LOUPES = [
  { slug: 'newton', name: 'Newton', optics: 'Galilean', weight: '40-50 g with frame', wd: '300-550 mm (fixed)', bestFor: 'Lowest-priced first pair for students, hygienists and assistants' },
  { slug: 'galileo', name: 'Galileo', optics: 'Galilean (wide field)', weight: '35-37 g with frame', wd: '300-580 mm (fixed)', bestFor: 'Everyday surgery, dentistry and hygiene; 110-170 mm field, 200 mm depth' },
  { slug: 'kepler', name: 'Kepler', optics: 'Conventional prismatic', weight: '68-85 g with frame', wd: '280-600 mm (fixed)', bestFor: 'High-magnification 4.0x-6.0x fine surgical and endodontic detail' },
  { slug: 'apollo', name: 'Apollo', optics: 'Ergonomic prismatic', weight: '55-58.2 g with frame', wd: '420, 450, 500 or 550 mm (fixed)', bestFor: 'Upright neck posture at a steady working distance' },
  { slug: 'medusa', name: 'Medusa', optics: 'Ergonomic prismatic', weight: '56-65 g with frame', wd: '300-600 mm (adjustable)', bestFor: 'Clinicians who alternate sitting and standing, up to 8.5x' },
] as const

export function GET() {
  const loupeRows = LOUPES.map((m) => {
    const entries = Object.entries(magnificationPriceByProduct[m.slug] ?? {})
    const prices = entries.map(([, p]) => p)
    const mags = entries.map(([k]) => k)
    const range = `${usd(Math.min(...prices))}-${usd(Math.max(...prices))}`
    const magRange = `${mags[0]}-${mags[mags.length - 1]}`
    return `| [${m.name}](${siteUrl}/product/${m.slug}) | ${m.optics} | ${magRange} | ${m.weight} | ${m.wd} | ${range} | ${m.bestFor} |`
  })

  const lightRows = [...LIGHTS, ...HEADLIGHTS].map((l) => {
    const kind = l.kind === 'head' ? 'Band headlight' : l.kind === 'wireless' ? 'Wireless loupe light' : 'Corded loupe light'
    return `| ${l.name} | ${kind} | ${l.lux.toLocaleString('en-US')} lux | ${l.headWeight} | from ${usd(lightFrom(l.slug))} | ${l.bestFor} |`
  })

  const body = [
    '# Agent Instructions - HeliosX Loupes',
    '',
    `> ${llmsSummary}`,
    '',
    llmsNameNote,
    '',
    'This file gives shopping and research AI agents exact product catalog specs, published USD pricing, ordering rules, and machine-readable feeds for `https://heliosxvision.com`.',
    '',
    '## Machine-readable endpoints',
    '',
    `- Product catalog feed (Google Shopping XML): ${siteUrl}/google-shopping.xml`,
    `- Site index for LLMs: ${siteUrl}/llms.txt`,
    `- Full guide corpus for LLMs: ${siteUrl}/llms-full.txt`,
    `- XML sitemap: ${siteUrl}/sitemap.xml`,
    `- Markdown negotiation: send \`Accept: text/markdown\` to any page URL to receive clean Markdown instead of HTML.`,
    '',
    '## Custom loupes catalog (published USD prices)',
    '',
    '| Model | Optics | Magnification | Weight | Working distance | Price (USD) | Best for |',
    '| --- | --- | --- | --- | --- | --- | --- |',
    ...loupeRows,
    '',
    '## LED loupe lights and surgical headlights',
    '',
    `Catalog URL: ${siteUrl}/product/lights (${LIGHT_BUNDLE_PERCENT_OFF}% off any light bundled with loupes; ${LIGHT_WARRANTY_YEARS}-year limited warranty).`,
    '',
    '| Model | Type | Output | Weight | Price (USD) | Best for |',
    '| --- | --- | --- | --- | --- | --- |',
    ...lightRows,
    '',
    '## Ordering, fitting and policies (verify before quoting)',
    '',
    '- **Sales model:** Direct online only; no in-person representative fittings.',
    '- **Measurement flow:** Buyers select model, magnification, frame and optional light on the product page and pay via Stripe checkout (card, Affirm or Klarna). Right after checkout, HeliosX emails a private measurement link to submit pupillary distance (optician or PD app) and working distance in operating posture. Specialists review every measurement before lenses are set.',
    `- **Prescription lenses:** Add ${usd(PRESCRIPTION_PRICE)} per pair.`,
    `- **Trainee discount:** Verified students, residents and fellows receive ${TRAINEE_PERCENT_OFF}% off after emailing proof of training status to ${supportEmail}.`,
    '- **Shipping and duties:** Standard worldwide shipping is included in every listed price, Delivered Duty Paid (DDP). Build time is 7-14 business days after measurement approval.',
    '- **Returns and warranty:** Non-prescription pairs carry 30-day free returns for a full refund. Prescription pairs can be cancelled for a full refund until production starts, and defects or fit corrections are covered afterward. All loupes include a limited lifetime warranty against manufacturer defects.',
    `- **Support:** ${supportEmail} (typically answered within 1 business day).`,
    '',
    '## Key buyer guides',
    '',
    `- [Best surgical loupes](${siteUrl}/best-surgical-loupe-brands)`,
    `- [Best dental loupes](${siteUrl}/best-dental-loupe-brands)`,
    `- [Ergonomic loupes compared](${siteUrl}/ergonomic-loupes)`,
    `- [Best neurosurgery loupes](${siteUrl}/neurosurgery-loupes)`,
    `- [Dental hygiene loupes](${siteUrl}/loupes-for-dental-hygiene)`,
    `- [Student loupes comparison](${siteUrl}/student-loupe-comparison)`,
    `- [Measure pupillary distance at home](${siteUrl}/measurements/ipd)`,
    '',
  ].join('\n')

  return new NextResponse(body, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  })
}
