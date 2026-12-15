import type { MetadataRoute } from 'next'

import contentDates from '@/lib/content-dates.json'
import { allSeoLandingPages, educationGuides } from '@/lib/seo-content'
import { absoluteUrl, siteUrl } from '@/lib/seo'
import { languageAlternates } from '@/lib/i18n'

// When each landing page / guide last had its own content changed, from git
// history (`npm run content-dates`). Accurate lastmod is what makes Google
// come back to re-read edited pages, so prefer it over hand-set dates.
const contentLastModified = contentDates as Record<string, string>

// Some pages are also revised in lib/seo-editorial.ts, which sets
// dateModified; use whichever date is newer.
const latest = (...dates: (string | undefined)[]) =>
  dates.filter((d): d is string => Boolean(d)).sort().at(-1)

// Default freshness used for any path that does not have an explicit
// override. Bump this when the broader site/content gets a meaningful
// refresh so crawlers see a real lastmod signal instead of `now`.
const SITE_CONTENT_LAST_MODIFIED = '2026-05-24'

// Per-path overrides for content that changes on its own cadence
// (homepage, product pages, legal docs). Keep dates in ISO format.
const staticPathLastModified: Record<string, string> = {
  '': '2026-12-10',
  '/product': '2026-10-17',
  '/product/medusa': '2026-10-17',
  '/product/apollo': '2026-10-17',
  '/product/galileo': '2026-10-17',
  '/product/newton': '2026-10-17',
  '/product/kepler': '2026-10-17',
  '/product/lights': '2026-10-28',
  '/education': '2026-09-09',
  '/measurements': '2026-09-09',
  '/measurements/ipd': '2026-12-14',
  '/faq': '2026-09-10',
  '/shipping': '2026-04-01',
  '/returns': '2026-09-09',
  '/warranty': '2026-09-09',
  '/privacy': '2026-04-01',
  '/about': '2026-12-10',
  '/missions': '2026-10-30',
  '/hospitals-and-universities': '2026-10-30',
  '/contact': '2026-10-13',
  '/terms': '2026-09-09',
  '/surgical-loupes-latin-america': '2026-10-02',
  '/research/intraoperative-magnification-who-uses-it.pdf': '2026-05-22',
  // Spanish and Portuguese pages (lib/i18n.ts).
  '/es': '2026-11-11',
  '/es/lupas-dentales': '2026-11-11',
  '/pt': '2026-11-11',
  '/pt/lupa-odontologica': '2026-11-11',
  '/es/mejores-lupas-dentales': '2026-11-11',
  '/es/mejores-lupas-quirurgicas': '2026-11-11',
  '/es/lupas-quirurgicas': '2026-11-11',
  '/es/lupas-dentales-con-luz': '2026-11-11',
  '/es/precio-lupas-dentales': '2026-11-11',
  '/pt/melhor-lupa-odontologica': '2026-11-11',
  '/pt/melhor-lupa-cirurgica': '2026-11-11',
  '/pt/lupa-cirurgica': '2026-11-11',
  '/pt/lupa-odontologica-com-fotoforo': '2026-11-11',
  '/pt/lupa-odontologica-preco': '2026-11-11',
}

const staticPaths = Object.keys(staticPathLastModified)

function toDate(iso: string): Date {
  return new Date(`${iso}T00:00:00.000Z`)
}

function priorityFor(path: string): number {
  if (path === '' || path === '/es' || path === '/pt') return 1
  if (path.startsWith('/product')) return 0.9
  if (path.startsWith('/education')) return 0.8
  return 0.75
}

function changeFrequencyFor(path: string): MetadataRoute.Sitemap[number]['changeFrequency'] {
  if (path === '') return 'weekly'
  if (path.startsWith('/product')) return 'weekly'
  if (path === '/faq' || path === '/education') return 'weekly'
  if (path.startsWith('/education/')) return 'monthly'
  if (
    path === '/shipping' ||
    path === '/returns' ||
    path === '/warranty' ||
    path === '/privacy' ||
    path === '/terms'
  ) {
    return 'yearly'
  }
  return 'monthly'
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = []

  for (const path of staticPaths) {
    entries.push({
      url: `${siteUrl}${path}`,
      lastModified: toDate(staticPathLastModified[path]),
      changeFrequency: changeFrequencyFor(path),
      priority: priorityFor(path),
    })
  }

  for (const page of allSeoLandingPages) {
    const path = `/${page.slug}`
    entries.push({
      url: `${siteUrl}${path}`,
      lastModified: toDate(
        latest(contentLastModified[page.slug], page.dateModified) ?? page.datePublished ?? SITE_CONTENT_LAST_MODIFIED
      ),
      changeFrequency: changeFrequencyFor(path),
      priority: priorityFor(path),
    })
  }

  for (const guide of educationGuides) {
    const path = `/education/${guide.slug}`
    entries.push({
      url: `${siteUrl}${path}`,
      lastModified: toDate(
        latest(contentLastModified[guide.slug], guide.dateModified) ?? guide.datePublished ?? SITE_CONTENT_LAST_MODIFIED
      ),
      changeFrequency: changeFrequencyFor(path),
      priority: priorityFor(path),
    })
  }

  // hreflang in the sitemap as well as in each page's <head>: every language
  // version lists all versions, so Google pairs them even before it crawls.
  for (const entry of entries) {
    const path = entry.url.slice(siteUrl.length) || '/'
    const languages = languageAlternates(path, absoluteUrl)
    if (languages) entry.alternates = { languages }
  }

  return entries
}
