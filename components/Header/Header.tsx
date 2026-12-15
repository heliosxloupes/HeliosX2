'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname, useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, X } from 'lucide-react'
import CartButton from '../CartButton'
import MobileStorefrontHeader from '@/components/mobile/MobileStorefrontHeader'
import { useContact } from '../Contact/ContactProvider'
import ProductMegaMenu from './ProductMegaMenu'

function MobileNav() {
  const [open, setOpen] = useState(false)
  const [isAdmin, setIsAdmin] = useState(false)
  const pathname = usePathname()
  const router = useRouter()
  const { openContact } = useContact()

  const toggle = () => setOpen((prev) => !prev)

  // Scroll lock when menu is open
  useEffect(() => {
    if (typeof document === "undefined") return;

    const body = document.body;
    const html = document.documentElement;

    const prevBodyOverflow = body.style.overflow;
    const prevBodyTouchAction = body.style.touchAction;
    const prevHtmlOverflow = html.style.overflow;

    if (open) {
      // lock scrolling on iOS + general
      body.style.overflow = "hidden";
      body.style.touchAction = "none";
      html.style.overflow = "hidden";
    } else {
      body.style.overflow = prevBodyOverflow;
      body.style.touchAction = prevBodyTouchAction;
      html.style.overflow = prevHtmlOverflow;
    }

    // cleanup on unmount
    return () => {
      body.style.overflow = prevBodyOverflow;
      body.style.touchAction = prevBodyTouchAction;
      html.style.overflow = prevHtmlOverflow;
    };
  }, [open]);

  useEffect(() => {
    fetch('/api/admin/me')
      .then((response) => response.json())
      .then((payload) => setIsAdmin(Boolean(payload?.admin)))
      .catch(() => setIsAdmin(false))
  }, [])

  const navItems = [
    { href: "/product", label: "Shop now" },
    { href: "/product/lights", label: "Lights" },
    { href: "/best-surgical-loupe-brands", label: "Surgical" },
    { href: "/best-dental-loupe-brands", label: "Dental" },
    { href: "/education", label: "Education" },
    { href: "/loupe-comparisons", label: "Compare" },
    { href: "/measurements", label: "Measurements" },
    { href: "/faq", label: "FAQ" },
    ...(isAdmin ? [{ href: "/admin", label: "Admin" }] : []),
  ];

  return (
    <>
      {/* Top bar */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-black/72 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
          {/* Logo / brand */}
          <button
            type="button"
            onClick={() => router.push("/")}
            className="flex items-center gap-2"
          >
            <Image
              src="/logominimalnowriting.png"
              alt="HeliosX"
              width={26}
              height={26}
              className="h-7 w-7 object-contain brightness-0 invert"
            />
            <span className="text-sm font-semibold tracking-[0.18em] uppercase text-neutral-200">
              HELIOSX
            </span>
          </button>

          <div className="flex items-center gap-3">
            {/* Cart button */}
            <CartButton variant="mobile" />

            {/* Hamburger */}
            <button
              type="button"
              onClick={toggle}
            className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/65 text-neutral-100 shadow-[0_10px_25px_rgba(0,0,0,0.28)]"
              aria-label="Toggle navigation"
            >
              <div className="flex flex-col items-center justify-center gap-1.5">
                <span className={`block h-[1.5px] w-4 bg-white transition-all duration-300 ${open ? 'rotate-45 translate-y-[5px]' : ''}`} />
                <span className={`block h-[1.5px] w-4 bg-white transition-all duration-300 ${open ? 'opacity-0' : ''}`} />
                <span className={`block h-[1.5px] w-4 bg-white transition-all duration-300 ${open ? '-rotate-45 -translate-y-[5px]' : ''}`} />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen overlay menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="fixed inset-0 z-40 overflow-y-auto overscroll-contain bg-black/95 backdrop-blur-xl"
            onClick={toggle}
          >
            {/* gradient background (static, not animated) */}
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute -top-32 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-emerald-500/22 blur-3xl" />
              <div className="absolute top-1/3 right-0 h-80 w-80 translate-x-1/4 rounded-full bg-sky-500/18 blur-3xl" />
              <div className="absolute bottom-[-120px] left-0 h-72 w-72 -translate-x-1/3 rounded-full bg-orange-400/16 blur-3xl" />
            </div>

            {/* sliding inner content panel */}
            <motion.div
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 24, opacity: 0 }}
              transition={{
                duration: 0.26,
                ease: [0.22, 0.61, 0.36, 1],
              }}
            className="relative mx-auto flex min-h-full max-w-6xl flex-col px-4 pt-4 pb-[calc(env(safe-area-inset-bottom)+2rem)]"
            onClick={(e) => e.stopPropagation()}
            >
              {/* Top row inside menu */}
              <div className="mb-8 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    router.push("/");
                  }}
                  className="flex items-center gap-2"
                >
                  <Image
                    src="/logominimalnowriting.png"
                    alt="HeliosX"
                    width={26}
                    height={26}
                    className="h-7 w-7 object-contain brightness-0 invert"
                  />
                  <span className="text-sm font-semibold tracking-[0.18em] uppercase text-neutral-50">
                    HELIOSX
                  </span>
                </button>

                <button
                  type="button"
                  onClick={toggle}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/70 text-neutral-100 transition hover:border-white/40 hover:bg-white/10"
                  aria-label="Close navigation"
                >
                  <X className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>

              {/* Nav links */}
              <nav className="mt-2 flex-1 space-y-8 text-neutral-100">
                <div>
                  <p className="mb-3 text-[0.7rem] font-semibold uppercase tracking-[0.25em] text-neutral-400">
                    Primary
                  </p>
                  <ul className="space-y-3">
                    {navItems.map((item) => (
                      <li key={item.href}>
                        <button
                          type="button"
                          onClick={() => {
                            setOpen(false);
                            if (item.href.includes('#')) {
                              const [path, hash] = item.href.split('#');
                              router.push(path);
                              setTimeout(() => {
                                const element = document.getElementById(hash);
                                if (element) {
                                  element.scrollIntoView({ behavior: 'smooth' });
                                }
                              }, 100);
                            } else {
                              router.push(item.href);
                            }
                          }}
                          className="w-full text-left"
                        >
                          <span
                            className={`text-[1.46rem] ${
                              pathname === item.href || (item.href.includes('#') && pathname === item.href.split('#')[0])
                                ? "bg-gradient-to-r from-white via-sky-200 to-emerald-200 bg-clip-text font-semibold text-transparent"
                                : "font-medium text-neutral-100"
                            }`}
                          >
                            {item.label}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="mb-3 text-[0.7rem] font-semibold uppercase tracking-[0.25em] text-neutral-400">
                    Quick links
                  </p>
                  <ul className="space-y-2 text-sm text-neutral-300">
                    <li>
                      <button
                        type="button"
                        onClick={() => {
                          setOpen(false)
                          openContact('mobile_navigation')
                        }}
                        className="flex items-center gap-2 text-emerald-200 transition hover:text-white"
                      >
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        Contact HeliosX
                      </button>
                    </li>
                    <li>
                      <Link
                        href="/best-surgical-loupe-brands"
                        onClick={() => setOpen(false)}
                        className="hover:text-white transition"
                      >
                        Surgical loupes
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/best-dental-loupe-brands"
                        onClick={() => setOpen(false)}
                        className="hover:text-white transition"
                      >
                        Dental loupes
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/faq"
                        onClick={() => setOpen(false)}
                        className="hover:text-white transition"
                      >
                        FAQ
                      </Link>
                    </li>
                  </ul>
                </div>
              </nav>

              {/* Bottom CTA line */}
              <div className="mt-8 flex items-center justify-between text-xs text-neutral-400">
                <span>Born in the OR. Built for surgeons.</span>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    router.push("/product");
                  }}
                  className="rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-[0.72rem] font-medium text-neutral-50 transition hover:bg-white/20"
                >
                  View loupes
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

const desktopNavItems = [
  { href: '/product', label: 'Loupes' },
  { href: '/product/lights', label: 'Lights' },
  { href: '/best-surgical-loupe-brands', label: 'Surgical' },
  { href: '/best-dental-loupe-brands', label: 'Dental' },
  { href: '/education', label: 'Education' },
  { href: '/loupe-comparisons', label: 'Compare' },
  { href: '/measurements', label: 'Measurements' },
  { href: '/faq', label: 'FAQ' },
]

export default function Header() {
  const headerRef = useRef<HTMLDivElement | null>(null)
  const [isAdmin, setIsAdmin] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [menuTop, setMenuTop] = useState(60)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const pathname = usePathname()
  const { openContact } = useContact()

  const openMenu = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    if (headerRef.current) setMenuTop(headerRef.current.getBoundingClientRect().bottom)
    setMenuOpen(true)
  }
  const closeMenu = (delay = 140) => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setMenuOpen(false), delay)
  }

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  useEffect(() => () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
  }, [])

  useEffect(() => {
    const header = headerRef.current
    if (!header) return

    // make sure header starts visible
    gsap.set(header, { yPercent: 0 })

    let lastScrollY = window.scrollY
    let isHidden = false
    const threshold = 12 // px of movement before we react

    const onScroll = () => {
      const currentY = window.scrollY
      const delta = currentY - lastScrollY

      // scrolling down
      if (delta > threshold && currentY > 80 && !isHidden) {
        isHidden = true
        setMenuOpen(false)
        gsap.to(header, {
          yPercent: -100,
          duration: 0.35,
          ease: 'power2.out',
        })
      }

      // scrolling up
      if (delta < -threshold && isHidden) {
        isHidden = false
        gsap.to(header, {
          yPercent: 0,
          duration: 0.35,
          ease: 'power2.out',
        })
      }

      lastScrollY = currentY
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  useEffect(() => {
    fetch('/api/admin/me')
      .then((response) => response.json())
      .then((payload) => setIsAdmin(Boolean(payload?.admin)))
      .catch(() => setIsAdmin(false))
  }, [])

  return (
    <>
      {/* Mobile nav */}
      <div className="block md:hidden">
        <MobileStorefrontHeader />
      </div>

      {/* Desktop nav */}
      <header
        ref={headerRef}
        className="hidden md:block fixed top-0 left-0 z-50 w-full bg-black/75 backdrop-blur-md border-b border-white/10"
        onMouseLeave={() => closeMenu()}
      >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-3 px-4 py-3 lg:px-8 xl:px-16">
        {/* Left: logo + wordmark */}
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <Image
            src="/logominimalnowriting.png"
            alt="HeliosX logo"
            width={32}
            height={32}
            className="h-8 w-8 shrink-0 object-contain brightness-0 invert"
            priority
          />
          <span className="hidden text-sm font-semibold uppercase tracking-[0.26em] text-neutral-200 lg:inline xl:tracking-[0.35em]">
            HELIOSX
          </span>
        </Link>

        {/* Center: nav */}
        <nav className="hidden min-w-0 items-center gap-2.5 whitespace-nowrap text-[0.65rem] font-medium uppercase tracking-[0.08em] md:flex lg:gap-4 lg:text-[0.68rem] lg:tracking-[0.14em] xl:gap-5 xl:text-[0.7rem] xl:tracking-[0.18em]">
          {desktopNavItems.map(({ href, label }) => {
            const isProduct = href === '/product'
            // Lights live under /product but have their own nav item.
            const active =
              (pathname === href || pathname.startsWith(href + '/')) && !(isProduct && pathname.startsWith('/product/lights'))
            return (
              <Link
                key={href}
                href={href}
                onMouseEnter={isProduct ? openMenu : () => closeMenu(0)}
                onFocus={isProduct ? openMenu : undefined}
                onClick={isProduct ? () => setMenuOpen(false) : undefined}
                aria-expanded={isProduct ? menuOpen : undefined}
                aria-controls={isProduct ? 'product-menu' : undefined}
                className={`relative shrink-0 transition-colors duration-200 ${
                  active || (isProduct && menuOpen)
                    ? 'text-white after:absolute after:-bottom-[2px] after:left-0 after:h-[1.5px] after:w-full after:rounded-full after:bg-emerald-400'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                {label}
              </Link>
            )
          })}
          {isAdmin && (
            <Link href="/admin" className="shrink-0 text-neutral-400 transition-colors hover:text-white">
              Admin
            </Link>
          )}
        </nav>

        {/* Right: Cart + Order CTA */}
        <div className="flex shrink-0 items-center gap-2 xl:gap-3">
          <button
            type="button"
            onClick={() => openContact('desktop_navigation')}
            className="hidden items-center gap-1.5 whitespace-nowrap text-[0.68rem] font-medium uppercase tracking-[0.14em] text-neutral-300 transition-colors hover:text-white xl:inline-flex xl:text-[0.7rem] xl:tracking-[0.18em]"
          >
            <Mail className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
            Contact
          </button>
          <CartButton />

          <Link
            href="/product"
            className="hidden shrink-0 whitespace-nowrap rounded-full bg-white px-3 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-black shadow-[0_4px_20px_rgba(255,255,255,0.18)] transition hover:bg-neutral-100 hover:shadow-[0_4px_28px_rgba(255,255,255,0.28)] md:inline-flex lg:px-4 lg:text-[0.7rem] lg:tracking-[0.2em]"
          >
            Order now
          </Link>
        </div>
      </div>
    </header>
    <ProductMegaMenu
      open={menuOpen}
      top={menuTop}
      onNavigate={() => setMenuOpen(false)}
      onMouseEnter={openMenu}
      onMouseLeave={() => closeMenu()}
    />
    </>
  )
}
