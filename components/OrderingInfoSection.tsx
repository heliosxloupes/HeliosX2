'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'

type OrderingStep = {
  number: string
  spineLabel: string
  badge: string
  title: string
  body: string
  bullets: string[]
  footnote: string
}

const steps: OrderingStep[] = [
  {
    number: '01',
    spineLabel: 'Configure',
    badge: 'Step 01 · Configure',
    title: 'Choose your system & magnification',
    body: 'Pick the HeliosX system that matches your specialty, select your frame style, and choose the magnification suited to the procedures you perform most.',
    bullets: [
      '2.5x – 3.5x for general practice and training',
      '4.0x – 8.5x for fine surgical and micro work',
      'Adjust frame or magnification anytime before build',
    ],
    footnote: 'Direct pricing published upfront — no rep quotes required.',
  },
  {
    number: '02',
    spineLabel: 'Checkout',
    badge: 'Step 02 · Checkout',
    title: 'Secure checkout, then fit confirmation',
    body: 'Complete checkout on our encrypted payment page. Immediately after your order, we email simple instructions to submit your measurements:',
    bullets: [
      'Pupillary distance (PD)',
      'Preferred working distance (approximate is okay)',
      'Optional prescription details for Rx lenses',
    ],
    footnote: 'No PD or working distance yet? We guide you with a simple phone tool.',
  },
  {
    number: '03',
    spineLabel: 'Verification & Shipping',
    badge: 'Step 03 · Verification & Shipping',
    title: 'Verification, build, and shipping',
    body: 'Once your measurements are confirmed, your loupes enter production. We verify optical alignment, clarity, and ergonomics in-lab before shipping.',
    bullets: [
      'Production begins only after your fit is confirmed',
      'Status updates sent at each build milestone',
      'We reach out immediately if any measurement looks off',
    ],
    footnote: 'Every pair ships lab-verified in a custom protective case.',
  },
]

export default function OrderingInfoSection() {
  const [activeIndex, setActiveIndex] = useState<number>(0)

  return (
    <section
      aria-labelledby="ordering-heading"
      className="relative border-t border-white/10 bg-transparent"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-8 md:py-24">
        {/* Clean editorial header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-emerald-200/80">
              Ordering process
            </p>
            <h2
              id="ordering-heading"
              className="mt-3 max-w-2xl text-2xl font-semibold leading-tight text-white md:text-4xl"
            >
              How HeliosX ordering works.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-6 text-neutral-400">
            Order first, dial in your fit step by step. Your loupes never enter production until
            your measurements are confirmed.
          </p>
        </motion.div>

        {/* Desktop & Tablet: Clean typographic vertical accordion (no distracting images) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10"
        >
          <ol
            className="hidden md:flex h-[390px] lg:h-[410px] w-full gap-3"
            aria-label="HeliosX ordering steps"
          >
            {steps.map((step, idx) => {
              const isActive = activeIndex === idx

              return (
                <li
                  key={step.number}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      setActiveIndex(idx)
                    }
                  }}
                  aria-expanded={isActive}
                  style={{
                    flexGrow: isActive ? 3.2 : 1,
                    flexBasis: '0%',
                  }}
                  className={`group relative h-full min-w-0 cursor-pointer overflow-hidden rounded-[24px] border backdrop-blur-md transition-[flex-grow,border-color,background-color,box-shadow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/70 motion-reduce:transition-none ${
                    isActive
                      ? 'border-white/25 bg-[#090e17]/95 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)]'
                      : 'border-white/10 bg-[#06090f]/75 hover:border-white/20 hover:bg-[#080d16]/90'
                  }`}
                >
                  {/* Whisper-quiet top-right glass sheen on active card */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                    style={{
                      background:
                        'radial-gradient(75% 65% at 100% 0%, rgba(110,231,183,0.08), transparent 65%), radial-gradient(60% 60% at 0% 100%, rgba(148,163,184,0.05), transparent 65%)',
                    }}
                  />

                  {/* Crisp 1px top lip highlight */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 top-0 h-px transition-opacity duration-500 ${
                      isActive
                        ? 'bg-gradient-to-r from-transparent via-emerald-300/60 to-transparent opacity-100'
                        : 'bg-gradient-to-r from-transparent via-white/15 to-transparent opacity-60'
                    }`}
                  />

                  {/* COLLAPSED VERTICAL BLADE (larger, clean typographic spine) */}
                  <div
                    aria-hidden={isActive}
                    className={`pointer-events-none absolute inset-0 flex flex-col items-center justify-between py-7 transition-all duration-300 ${
                      isActive ? 'opacity-0 scale-95' : 'opacity-100 scale-100 delay-150'
                    }`}
                  >
                    <span className="font-mono text-xs font-medium tracking-[0.2em] text-neutral-500 transition-colors duration-300 group-hover:text-emerald-300">
                      {step.number}
                    </span>

                    <div className="flex flex-col items-center gap-4">
                      <span
                        className="whitespace-nowrap text-xl font-medium tracking-[-0.01em] text-white/85 transition-colors duration-300 group-hover:text-white lg:text-[22px]"
                        style={{
                          writingMode: 'vertical-rl',
                          transform: 'rotate(180deg)',
                        }}
                      >
                        {step.spineLabel}
                      </span>
                      <span className="h-5 w-px bg-white/20 transition-colors duration-300 group-hover:bg-emerald-300/70" />
                    </div>
                  </div>

                  {/* EXPANDED STEP PANEL (fixed min-width avoids text reflow during expansion) */}
                  <div
                    className={`absolute inset-0 flex flex-col justify-between p-7 lg:p-9 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive
                        ? 'opacity-100 translate-y-0 delay-150'
                        : 'pointer-events-none opacity-0 translate-y-2 duration-200'
                    }`}
                  >
                    {/* Top metadata row */}
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-emerald-200/90">
                        <span className="text-neutral-500">{step.number}</span>
                        <span className="h-3 w-px bg-white/15" />
                        <span>{step.spineLabel}</span>
                      </span>
                      <span className="font-mono text-[11px] tracking-[0.18em] text-neutral-500">
                        {step.number} / 03
                      </span>
                    </div>

                    {/* Core step content */}
                    <div className="w-[min(540px,100%)] min-w-[340px] space-y-4">
                      <h3 className="text-2xl font-semibold leading-tight tracking-[-0.02em] text-white lg:text-[28px]">
                        {step.title}
                      </h3>

                      <p className="max-w-lg text-sm leading-6 text-neutral-300">
                        {step.body}
                      </p>

                      <ul className="space-y-2 border-t border-white/10 pt-4 text-[13px] leading-5 text-neutral-200">
                        {step.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-[9px] h-px w-2.5 shrink-0 bg-emerald-300/80"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Subtle footnote */}
                    <p className="w-[min(540px,100%)] min-w-[340px] text-xs text-neutral-500">
                      {step.footnote}
                    </p>
                  </div>
                </li>
              )
            })}
          </ol>

          {/* Mobile: Clean stacked tap-to-expand typographic accordion */}
          <ol className="flex flex-col gap-3 md:hidden" aria-label="HeliosX ordering steps">
            {steps.map((step, idx) => {
              const isActive = activeIndex === idx

              return (
                <li
                  key={step.number}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative cursor-pointer overflow-hidden rounded-2xl border backdrop-blur-md transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive
                      ? 'border-white/25 bg-[#090e17]/95 p-6'
                      : 'border-white/10 bg-[#06090f]/75 px-5 py-5'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-baseline gap-3">
                      <span
                        className={`font-mono text-xs tracking-[0.18em] transition-colors ${
                          isActive ? 'text-emerald-300' : 'text-neutral-500'
                        }`}
                      >
                        {step.number}
                      </span>
                      <span className="text-lg font-medium tracking-[-0.01em] text-white">
                        {step.spineLabel}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                      {isActive ? '03' === step.number ? '03 / 03' : `${step.number} / 03` : '+'}
                    </span>
                  </div>

                  {isActive && (
                    <div className="mt-4 space-y-3 border-t border-white/10 pt-4">
                      <h3 className="text-lg font-semibold leading-snug text-white">
                        {step.title}
                      </h3>
                      <p className="text-xs leading-6 text-neutral-300">{step.body}</p>
                      <ul className="space-y-1.5 pt-1 text-xs text-neutral-200">
                        {step.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="mt-[7px] h-px w-2 shrink-0 bg-emerald-300/80"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="pt-1 text-[11px] text-neutral-500">{step.footnote}</p>
                    </div>
                  )}
                </li>
              )
            })}
          </ol>

          {/* Quiet PD & Rx reassurance strip underneath */}
          <div className="mt-4 rounded-2xl border border-white/10 bg-[#06090f]/75 px-6 py-5 backdrop-blur-md md:px-7">
            <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between md:gap-8">
              <div className="shrink-0">
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-emerald-200/80">
                  PD &amp; prescription workflow
                </p>
                <p className="mt-1 text-sm font-medium text-white md:text-base">
                  Order first. We handle the fit, step by step.
                </p>
              </div>
              <p className="max-w-xl text-xs leading-6 text-neutral-400 md:text-sm">
                You do not need your PD or Rx ready to explore frames and magnification. Place your
                order, and we walk you through measurements via email with a final double-check
                before your HeliosX system is built.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
