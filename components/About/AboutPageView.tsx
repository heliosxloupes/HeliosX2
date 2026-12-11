import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

import Header from '@/components/Header'
import JsonLd from '@/components/JsonLd'
import { linkifyText } from '@/components/seo/linkify'
import { breadcrumbJsonLd, faqJsonLd, organizationJsonLd, siteUrl, supportEmail, webPageJsonLd } from '@/lib/seo'
import type { TrustPage, TrustSection } from '@/lib/trust-pages'

import s from './AboutPageView.module.css'

// /about: the single source of truth on who HeliosX is, for people and for AI search.
// Content lives in lib/trust-pages.ts (shared with the Markdown version).

const PHOTO: Record<string, string> = {
  Newton: '/guides/newton-galilean-loupes.webp',
  Galileo: '/guides/galileo-dental-surgical-loupes.webp',
  Kepler: '/guides/kepler-prismatic-surgical-loupes.webp',
  Apollo: '/guides/apollo-ergonomic-surgical-loupes.webp',
  Medusa: '/guides/medusa-adjustable-surgical-loupes.webp',
  Lights: '/guides/antares-dental-headlight.webp',
}

function Bullets({ items }: { items?: string[] }) {
  if (!items?.length) return null
  return (
    <ul className={s.bullets}>
      {items.map((b) => (
        <li key={b}>{linkifyText(b)}</li>
      ))}
    </ul>
  )
}

function Body({ section }: { section: TrustSection }) {
  switch (section.layout) {
    case 'team':
      return (
        <>
          <p className={s.statement}>{section.body}</p>
          <Bullets items={section.bullets} />
        </>
      )
    case 'manifesto':
      return <p className={s.manifesto}>{section.body}</p>
    case 'lineup':
      return (
        <>
          <p className={s.text}>{section.body}</p>
          <ul className={s.models}>
            {section.lineup?.map((r) => (
              <li key={r.name} className={s.model}>
                <span className={s.modelPhoto}>
                  <Image src={PHOTO[r.name]} alt={`HeliosX ${r.name}`} fill sizes="(max-width: 860px) 50vw, 360px" />
                </span>
                <span className={s.modelBody}>
                  <Link href={r.href} className={s.modelName}>
                    {r.name}
                    <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.75} />
                  </Link>
                  <span className={s.modelKind}>{r.kind}</span>
                  <span className={s.modelMeta}>
                    <span>{r.range}</span>
                    <strong>{r.price}</strong>
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </>
      )
    case 'timeline':
      return (
        <>
          <p className={s.text}>{section.body}</p>
          <ol className={s.timeline}>
            {section.bullets?.map((b) => {
              const [head, ...restParts] = b.split(': ')
              const rest = [restParts.join(': ')].map((t) => t.charAt(0).toUpperCase() + t.slice(1))
              return (
                <li key={b}>
                  <strong>{head}</strong>
                  <span>{rest[0]}</span>
                </li>
              )
            })}
          </ol>
        </>
      )
    case 'links':
      return (
        <>
          <p className={s.text}>{section.body}</p>
          <ul className={s.links}>
            {section.links?.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>
                  {l.label}
                  <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.75} />
                </Link>
              </li>
            ))}
          </ul>
        </>
      )
    default:
      return (
        <>
          <p className={s.text}>{linkifyText(section.body)}</p>
          <Bullets items={section.bullets} />
        </>
      )
  }
}

export default function AboutPageView({ page }: { page: TrustPage }) {
  const [lead, tail] = page.title.split(': ')
  const lineup = page.sections.flatMap((x) => x.lineup ?? [])
  const lowest = lineup[0]?.price.split('–')[0] ?? ''
  const medusaFrom = lineup.find((r) => r.name === 'Medusa')?.price.split('–')[0] ?? ''
  return (
    <>
      <JsonLd
        data={[
          organizationJsonLd(),
          {
            ...webPageJsonLd({ title: page.metaTitle, description: page.description, path: page.path, type: 'AboutPage' }),
            mainEntity: { '@id': `${siteUrl}/#organization` },
          },
          ...(page.faqs?.length ? [faqJsonLd(page.faqs)] : []),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: page.kicker, path: page.path },
          ]),
        ]}
      />
      <Header />
      <main className={s.page}>
        <header className={s.hero}>
          <div className={s.heroInner}>
            <div className={s.heroCopy}>
              <h1 className={s.title}>
                <span className={s.titleLead}>{lead}</span>
                {tail ? <span className={s.titleTail}>{tail}</span> : null}
              </h1>
              <p className={s.intro}>{page.intro}</p>
              <div className={s.actions}>
                <a href="#every-model-every-price-in-public" className={s.primary}>
                  See every model and price
                </a>
                <a href={`mailto:${supportEmail}`} className={s.secondary}>
                  Talk to a loupe specialist
                </a>
              </div>
            </div>
            <figure className={s.film}>
              <video
                className={s.filmVideo}
                src="/about/heliosx-medusa-film.mp4"
                poster="/about/heliosx-medusa-film-poster.jpg"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-hidden="true"
              />
              <figcaption className={s.filmCaption}>
                <strong>Medusa</strong> ergonomic prismatic loupes, from {medusaFrom}
              </figcaption>
            </figure>
          </div>
        </header>

        {page.facts?.length ? (
          <section className={s.glance} aria-labelledby="at-a-glance">
            <h2 id="at-a-glance" className={s.glanceTitle}>HeliosX at a glance</h2>
            <ul className={s.stats}>
              <li><strong>110+</strong><span>countries where clinicians work with HeliosX optics</span></li>
              <li><strong>{lowest}</strong><span>starting price, with every model priced in public</span></li>
              <li><strong>$0</strong><span>shipping to any country, with import duties and taxes covered (DDP)</span></li>
            </ul>
            <dl className={s.facts}>
              {page.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        ) : null}

        <div className={s.sections}>
          {page.sections.map((section) => {
            const id = section.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
            return (
              <section key={section.title} id={id} className={`${s.section} ${section.layout === 'lineup' || section.layout === 'manifesto' ? s.sectionWide : ''} ${section.layout === 'manifesto' ? s.sectionManifesto : ''}`}>
                <h2 className={s.h2}>{section.title}</h2>
                <div className={s.content}>
                  <Body section={section} />
                </div>
              </section>
            )
          })}
        </div>

        {page.faqs?.length ? (
          <section className={s.faq} aria-labelledby="questions-about-heliosx">
            <h2 id="questions-about-heliosx" className={s.h2}>Questions about HeliosX</h2>
            <div className={s.faqList}>
              {page.faqs.map((f) => (
                <div key={f.question} className={s.faqItem}>
                  <h3>{f.question}</h3>
                  <p>{f.answer}</p>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        <p className={s.footnote}>
          Email{' '}
          <a href={`mailto:${supportEmail}`}>{supportEmail}</a>
          {' · '}
          <Link href="/measurements">Measuring guide</Link>
          {' · '}
          <Link href="/faq">FAQ</Link>
        </p>
      </main>
    </>
  )
}
