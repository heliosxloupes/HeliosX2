import Header from '@/components/Header/Header'
import DesktopLightsExperience from '@/components/lights/DesktopLightsExperience'
import MobileLightsExperience from '@/components/mobile/MobileLightsExperience'
import { ALL_LIGHTS, BATTERIES, LIGHT_WARRANTY_YEARS, lightFrom } from '@/lib/lights'
import JsonLd from '@/components/JsonLd'
import { LIGHT_BUNDLE_PERCENT_OFF, lightPriceBySlug } from '@/lib/pricing'
import { absoluteUrl, buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Shop HeliosX LED Loupe Lights & Headlights (9 Models) | HeliosX',
  description: `Shop all 9 HeliosX corded and wireless LED loupe lights and surgical headlights (45,000 to 198,000 lux), from $${Math.min(...ALL_LIGHTS.map((l) => lightFrom(l.slug)))}. ${LIGHT_WARRANTY_YEARS}-year warranty and ${LIGHT_BUNDLE_PERCENT_OFF}% off when bundled with loupes.`,
  path: '/product/lights',
  keywords: ['HeliosX loupe lights', 'buy LED loupe light', 'corded loupe light', 'wireless loupe light', 'HeliosX Polaris', 'HeliosX Vega', 'HeliosX Nova', 'HeliosX Canopus'],
})

// One Product per light (all 9 models: corded, wireless, and headlights) with
// per-SKU Offers matching google-shopping.xml so Merchant Center verifies every price.
const batteryById = new Map(BATTERIES.map((b) => [b.id, b]))
const lightsJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'HeliosX LED loupe lights and surgical headlights',
  itemListElement: ALL_LIGHTS.map((light, i) => {
    const entry = lightPriceBySlug[light.slug]
    const offers = Object.entries(entry.prices).map(([optionId, price]) => {
      const bat = batteryById.get(optionId)
      const optionUrl =
        light.kind === 'corded'
          ? absoluteUrl(`/product/lights?light=${light.slug}&battery=${optionId}`)
          : absoluteUrl(`/product/lights?light=${light.slug}`)
      return {
        '@type': 'Offer',
        sku: `heliosx-light-${light.slug}-${optionId}`,
        name: bat ? `${entry.name} (${bat.label} ${bat.hours}h Battery)` : entry.name,
        price,
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        url: optionUrl,
      }
    })
    return {
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Product',
        name: entry.name,
        sku: `heliosx-light-${light.slug}`,
        description: `${light.kind === 'wireless' ? 'Wireless' : light.kind === 'head' ? 'Cordless headlight' : 'Corded'} LED ${light.kind === 'head' ? 'surgical headlight' : 'loupe light'}, ${light.lux.toLocaleString('en-US')} lux, weight ${light.headWeight}. ${light.bestFor}`,
        image: absoluteUrl(light.image),
        brand: { '@type': 'Brand', name: 'HeliosX' },
        offers: offers.length === 1 ? offers[0] : offers,
      },
    }
  }),
}

export default function LightsPage() {
  return (
    <>
      <JsonLd data={lightsJsonLd} />
      <Header />
      <div className="md:hidden">
        <MobileLightsExperience />
      </div>
      <div className="hidden md:block">
        <DesktopLightsExperience />
      </div>
    </>
  )
}
