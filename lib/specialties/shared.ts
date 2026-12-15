import type { ContentFaq, ContentSection, SeoLandingPage } from '../seo-content'
import { ALL_LIGHTS, HEADLIGHTS, LIGHT_WARRANTY_YEARS, LIGHTS, lightFrom, type LightSlug } from '../lights'
import {
  LIGHT_BUNDLE_PERCENT_OFF,
  PRESCRIPTION_PRICE,
  TRAINEE_PERCENT_OFF,
  bundledLightPrice,
  lightPriceBySlug,
  magnificationPriceByProduct,
} from '../pricing'

export type SpecialtyRewrite = Partial<SeoLandingPage> & { dateModified: string }

export const DATE_MODIFIED = '2026-12-14'

export const usd = (value: number) => `$${value.toLocaleString('en-US')}`

export const from = (model: string) =>
  usd(Math.min(...Object.values(magnificationPriceByProduct[model])))

export const priceAt = (model: string, mag: string) =>
  usd(magnificationPriceByProduct[model][mag])

export const priceRange = (model: string) => {
  const prices = Object.values(magnificationPriceByProduct[model])
  return `${usd(Math.min(...prices))} - ${usd(Math.max(...prices))}`
}

export const lightInfo = (slug: LightSlug) => ALL_LIGHTS.find((l) => l.slug === slug)!

export const lightStart = (slug: LightSlug) => usd(lightFrom(slug))

export const lightBundledStart = (slug: LightSlug) => usd(bundledLightPrice(lightFrom(slug)))

export const luxText = (slug: LightSlug) => `${lightInfo(slug).lux.toLocaleString('en-US')} lux`

export const section = (
  title: string,
  body: string,
  bullets: string[] = [],
  sourceHref?: string,
  sourceLabel?: string,
): ContentSection => ({
  title,
  body,
  bullets,
  ...(sourceHref ? { sourceHref, sourceLabel } : {}),
})

export const faq = (question: string, answer: string): ContentFaq => ({ question, answer })

/** Standard HeliosX spec table rows using clean "HeliosX ..." labels so PriceChart & Medusa callouts work automatically. */
export const MODEL_ROWS = {
  newton: () => [
    'HeliosX Newton',
    'Galilean',
    '2.5x - 3.5x',
    '80 - 120 mm',
    '170 mm',
    '40 - 50 g',
    '300 - 550 mm (fixed)',
    priceRange('newton'),
  ],
  galileo: () => [
    'HeliosX Galileo',
    'Galilean',
    '2.5x - 3.5x',
    '110 - 170 mm',
    '200 mm',
    '35 - 37 g',
    '300 - 580 mm (fixed)',
    priceRange('galileo'),
  ],
  kepler: () => [
    'HeliosX Kepler',
    'Conventional prismatic',
    '4.0x - 6.0x',
    '50 - 75 mm',
    '80 mm',
    '68 - 85 g',
    '280 - 600 mm (fixed)',
    priceRange('kepler'),
  ],
  apollo: () => [
    'HeliosX Apollo',
    'Ergonomic prismatic',
    '3.0x - 6.0x',
    '50 - 105 mm',
    'By magnification',
    '55 - 58.2 g',
    '420, 450, 500 or 550 mm',
    priceRange('apollo'),
  ],
  medusa: () => [
    'HeliosX Medusa',
    'Ergonomic prismatic',
    '3.0x - 8.5x',
    '50 - 80 mm',
    '40 - 110 mm',
    '56 - 65 g',
    '300 - 600 mm (adjustable)',
    priceRange('medusa'),
  ],
} as const

export {
  ALL_LIGHTS,
  HEADLIGHTS,
  LIGHT_BUNDLE_PERCENT_OFF,
  LIGHT_WARRANTY_YEARS,
  LIGHTS,
  PRESCRIPTION_PRICE,
  TRAINEE_PERCENT_OFF,
  bundledLightPrice,
  lightFrom,
  lightPriceBySlug,
  magnificationPriceByProduct,
}
