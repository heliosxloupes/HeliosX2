import { siteUrl } from '@/lib/seo'

export const dynamic = 'force-static'

export function GET() {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${siteUrl}/agents.md</loc>
    <changefreq>weekly</changefreq>
  </url>
  <url>
    <loc>${siteUrl}/llms.txt</loc>
    <changefreq>weekly</changefreq>
  </url>
  <url>
    <loc>${siteUrl}/llms-full.txt</loc>
    <changefreq>weekly</changefreq>
  </url>
</urlset>
`
  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  })
}
