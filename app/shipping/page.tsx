import type { Metadata } from 'next'
import { Truck, Clock, PackageCheck, Wallet } from 'lucide-react'

import Header from '@/components/Header'
import { buildMetadata } from '@/lib/seo'

const linkClass =
  'text-emerald-200 underline decoration-emerald-200/40 underline-offset-4 transition hover:text-white'

export const metadata: Metadata = buildMetadata({
  title: 'Free Shipping & Delivery Times | HeliosX Loupes',
  description: 'Worldwide shipping, production times, transit estimates, and order tracking for HeliosX surgical and dental loupes.',
  path: '/shipping',
})

export default function ShippingPage() {
  return (
    <>
      <Header />
      <main className="hx-mobile-policy min-h-screen bg-black px-4 pt-28 text-white">
        <article className="mx-auto max-w-3xl space-y-6 pb-20">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-emerald-200/80">
            Order &amp; delivery
          </p>
          <h1 className="text-3xl font-semibold md:text-4xl">Shipping</h1>

          <section className="space-y-3">
            <h2 className="flex items-center gap-2.5 text-lg font-semibold text-white">
              <Truck className="h-5 w-5 shrink-0 text-emerald-300" strokeWidth={1.75} aria-hidden="true" />
              Where we ship
            </h2>
            <p className="text-neutral-300">
              HeliosX ships worldwide to destinations supported by our payment provider and international carriers. Enter your delivery address during checkout to confirm availability for your location.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="flex items-center gap-2.5 text-lg font-semibold text-white">
              <Clock className="h-5 w-5 shrink-0 text-emerald-300" strokeWidth={1.75} aria-hidden="true" />
              Production and transit time
            </h2>
            <ul className="list-disc space-y-2 pl-5 text-neutral-300">
              <li><strong className="text-white">Production:</strong> an estimated 7–14 business days after your measurements and prescription information, when applicable, are received and approved. Prescription orders add an estimated 5–7 business days.</li>
              <li><strong className="text-white">Shipping:</strong> an estimated 7–14 business days after your order leaves us, depending on destination, carrier service, and customs processing.</li>
            </ul>
            <p className="text-neutral-300">
              All production and delivery times are estimates and can vary. An order is not late until it falls outside these estimated windows. Requests to cancel or return an order while it is in production or in transit within these windows are not accepted. Once your pair is delivered, our 30-day return window applies. See our{' '}
              <a href="/returns" className={linkClass}>returns policy</a> for details.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="flex items-center gap-2.5 text-lg font-semibold text-white">
              <PackageCheck className="h-5 w-5 shrink-0 text-emerald-300" strokeWidth={1.75} aria-hidden="true" />
              Tracking and updates
            </h2>
            <p className="text-neutral-300">
              Once your order ships, you receive an email with carrier and tracking information. Address changes are possible before the carrier takes possession of the package. Contact{' '}
              <a href="mailto:support@heliosxvision.com" className="text-emerald-200 underline decoration-emerald-200/40 underline-offset-4 transition hover:text-white">
                support@heliosxvision.com
              </a>{' '}
              as soon as possible to update an address before shipment.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="flex items-center gap-2.5 text-lg font-semibold text-white">
              <Wallet className="h-5 w-5 shrink-0 text-emerald-300" strokeWidth={1.75} aria-hidden="true" />
              Shipping included
            </h2>
            <p className="text-neutral-300">
              Free worldwide shipping is included in every listed product price with no minimum order. Orders ship Delivered Duty Paid (DDP), meaning standard shipping, import duties, and taxes are covered by HeliosX with no surprise fees at delivery. Transit time varies by destination, carrier service, and customs processing.
            </p>
          </section>
        </article>
      </main>
    </>
  )
}
