import type { Metadata } from 'next'
import { ShieldCheck, RotateCcw, ClipboardCheck, Mail, Truck, Ruler, Scale } from 'lucide-react'

import Header from '@/components/Header'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Returns & Refunds | HeliosX Loupes',
  description: 'Try your loupes in your own clinic. Not right? Return non-prescription pairs within 30 days of delivery for a full refund, return shipping on us.',
  path: '/returns',
})

const linkClass =
  'text-emerald-200 underline decoration-emerald-200/40 underline-offset-4 transition hover:text-white'

function SupportEmail() {
  return (
    <a href="mailto:support@heliosxvision.com" className={linkClass}>
      support@heliosxvision.com
    </a>
  )
}

export default function ReturnsPage() {
  return (
    <>
      <Header />
      <main className="hx-mobile-policy min-h-screen bg-black px-4 pt-28 text-white">
        <article className="mx-auto max-w-3xl space-y-6 pb-20">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-emerald-200/80">
            Order &amp; delivery
          </p>
          <h1 className="text-3xl font-semibold md:text-4xl">Returns and refunds</h1>

          <div className="rounded-2xl border border-emerald-300/25 bg-emerald-300/[0.06] p-5 text-sm leading-7 text-neutral-200">
            <p><strong className="text-white">30-day returns:</strong> Return any non-prescription pair within 30 days of delivery for a full refund. Return shipping is on us.</p>
            <p><strong className="text-white">Fit not right:</strong> We adjust or remake the pair free of charge.</p>
            <p><strong className="text-white">Prescription pairs:</strong> Cancel for a full refund any time before production starts. After that, we cover defects and fit corrections.</p>
            <p><strong className="text-white">Shipped orders:</strong> Once an order ships, it cannot be cancelled. The 30-day return window starts on delivery.</p>
            <p><strong className="text-white">Warranty:</strong> Every pair has a limited lifetime warranty.</p>
          </div>

          <section className="space-y-3">
            <h2 className="flex items-center gap-2.5 text-lg font-semibold text-white">
              <RotateCcw className="h-5 w-5 shrink-0 text-emerald-300" strokeWidth={1.75} aria-hidden="true" />
              30-day returns on non-prescription pairs
            </h2>
            <p className="text-neutral-300">
              Buying loupes you have never tried on is a leap, so try them where it counts: in your own clinic or operating room. If the pair is not right for you, email us within 30 days of delivery, send the loupes back in their original condition with the case and accessories, and we refund the full price of the loupes. We cover the return shipping with a prepaid label or by refunding your postage.
            </p>
            <p className="text-neutral-300">
              Every return needs our approval before it is sent. We cannot accept packages returned without it. Returns that arrive used beyond normal trial wear, damaged, or missing the case or accessories may receive a partial refund. Approved refunds go back to your original payment method within 5–7 business days of the pair reaching us and passing inspection.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="flex items-center gap-2.5 text-lg font-semibold text-white">
              <Ruler className="h-5 w-5 shrink-0 text-emerald-300" strokeWidth={1.75} aria-hidden="true" />
              When the fit or pupillary distance is off
            </h2>
            <p className="text-neutral-300">
              If the pupillary distance, working distance or fit does not feel right, tell us first. We adjust or remake the pair at no charge. If a non-prescription pair still is not right for you, you can return it within the 30-day window for a full refund.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="flex items-center gap-2.5 text-lg font-semibold text-white">
              <ClipboardCheck className="h-5 w-5 shrink-0 text-emerald-300" strokeWidth={1.75} aria-hidden="true" />
              Prescription pairs
            </h2>
            <p className="text-neutral-300">
              Prescription lenses are ground for one person, so prescription pairs can be cancelled for a full refund any time before production starts, but not returned afterwards for a change of mind. Before production we review your pupillary distance, working distance, frame and prescription with you. If a finished pair does not match the measurements you approved, we correct or remake it.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="flex items-center gap-2.5 text-lg font-semibold text-white">
              <Truck className="h-5 w-5 shrink-0 text-emerald-300" strokeWidth={1.75} aria-hidden="true" />
              Orders in transit
            </h2>
            <p className="text-neutral-300">
              Production takes an estimated 7–14 business days and shipping an estimated 7–14 business days, as listed on our{' '}
              <a href="/shipping" className={linkClass}>shipping page</a>. Orders cannot be cancelled or returned while they are in production or on their way within these windows. Delivery dates are estimates. Carrier and customs delays are outside our control and are not grounds for a refund. Your 30-day return window starts on the day the pair is delivered.
            </p>
            <p className="text-neutral-300">
              If a package is refused, left unclaimed, or sent back to us by the carrier, we refund the price of the loupes minus a 20% restocking fee. The fee is 20% of the loupe price and does not apply to taxes or shipping.
            </p>
            <p className="text-neutral-300">
              If tracking shows no movement for 10 business days past the estimated delivery date, contact us. We open a claim with the carrier and either send a replacement or refund your order.            </p>
          </section>

          <section className="space-y-3">
            <h2 className="flex items-center gap-2.5 text-lg font-semibold text-white">
              <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-300" strokeWidth={1.75} aria-hidden="true" />
              Defects and warranty
            </h2>
            <p className="text-neutral-300">
              Every pair is covered by a limited lifetime warranty against manufacturer defects in materials and workmanship. Confirmed defects are eligible for repair, replacement or exchange. Reach out to <SupportEmail /> and we will help work out the right fix.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="flex items-center gap-2.5 text-lg font-semibold text-white">
              <Scale className="h-5 w-5 shrink-0 text-emerald-300" strokeWidth={1.75} aria-hidden="true" />
              Payment disputes
            </h2>
            <p className="text-neutral-300">
              Please contact us before opening a dispute or chargeback with your bank. Most issues are resolved faster by email, and we will work with you under this policy.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="flex items-center gap-2.5 text-lg font-semibold text-white">
              <Mail className="h-5 w-5 shrink-0 text-emerald-300" strokeWidth={1.75} aria-hidden="true" />
              How to start a return
            </h2>
            <p className="text-neutral-300">
              Email <SupportEmail /> with your order number and whether you are returning the pair or reporting an issue, with photos when relevant. We reply within one business day with return instructions.
            </p>
          </section>
        </article>
      </main>
    </>
  )
}
