'use client'

import { useEffect, useRef } from 'react'

/**
 * ASCII snowfall for the December Sale dock. Flakes fall at three depths
 * (far ".", mid "+", near "*"), sway on a slow wind, and settle into a drift
 * along the bottom edge that slowly melts so it never fills the dock. A
 * pointer moving over the dock blows nearby flakes aside. Canvas 2D, capped
 * at 30fps, paused while the tab is hidden. Under reduced motion it draws one
 * still frame with the drift already settled.
 */

type Flake = { x: number; y: number; z: number; phase: number; glint: number }

const FPS = 30
const CELL = 7 // drift column width, px
const MONO = 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace'

function makeFlake(w: number, h: number, anywhere: boolean): Flake {
  return {
    x: Math.random() * w,
    y: anywhere ? Math.random() * h : -10 - Math.random() * 20,
    z: Math.random(),
    phase: Math.random() * Math.PI * 2,
    glint: Math.random(),
  }
}

export default function SnowField({ still = false }: { still?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let w = 0
    let h = 0
    let flakes: Flake[] = []
    let drift: number[] = []
    const pointer = { x: -999, y: -999, vx: 0, active: false }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      w = rect.width
      h = rect.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.round(Math.min(240, Math.max(60, (w * h) / 150)))
      flakes = Array.from({ length: count }, () => makeFlake(w, h, true))
      const cols = Math.ceil(w / CELL) + 1
      // Start with a soft, uneven drift so the dock never looks empty.
      drift = Array.from({ length: cols }, (_, i) => 7 + 3 * Math.sin(i * 0.35) + 2 * Math.sin(i * 0.11 + 1))
    }

    const maxDrift = () => Math.max(12, h * 0.3)

    const settle = (x: number) => {
      const i = Math.max(0, Math.min(drift.length - 1, Math.floor(x / CELL)))
      const cap = maxDrift()
      drift[i] = Math.min(cap, drift[i] + 2.4)
      if (i > 0) drift[i - 1] = Math.min(cap, drift[i - 1] + 0.6)
      if (i < drift.length - 1) drift[i + 1] = Math.min(cap, drift[i + 1] + 0.6)
    }

    const step = (t: number, dt: number) => {
      const wind = 10 * Math.sin(t * 0.00023) + 5 * Math.sin(t * 0.00071 + 2)
      for (const f of flakes) {
        const speed = 9 + f.z * 26
        f.y += speed * dt
        f.x += (wind * (0.4 + f.z) + Math.sin(t * 0.0012 + f.phase) * (4 + f.z * 6)) * dt

        if (pointer.active) {
          const dx = f.x - pointer.x
          const dy = f.y - pointer.y
          const d2 = dx * dx + dy * dy
          if (d2 < 2500) {
            const push = (1 - d2 / 2500) * (60 + Math.abs(pointer.vx) * 0.4)
            const d = Math.sqrt(d2) || 1
            f.x += (dx / d) * push * dt
            f.y += (dy / d) * push * dt * 0.6
          }
        }

        if (f.x < -8) f.x += w + 16
        else if (f.x > w + 8) f.x -= w + 16

        const i = Math.max(0, Math.min(drift.length - 1, Math.floor(f.x / CELL)))
        if (f.y >= h - drift[i] - 2) {
          // Only near flakes land on the drift; far ones fall behind it.
          if (f.z > 0.45) settle(f.x)
          Object.assign(f, makeFlake(w, h, false))
        }
      }
      // Melt and smooth, so the drift breathes instead of filling up.
      const next = drift.slice()
      for (let i = 0; i < drift.length; i++) {
        const l = drift[i - 1] ?? drift[i]
        const r = drift[i + 1] ?? drift[i]
        next[i] = Math.max(2, drift[i] * 0.96 + (l + r) * 0.02 - 0.6 * dt)
      }
      drift = next
      pointer.vx *= 0.9
    }

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h)
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'

      for (const f of flakes) {
        const near = f.z > 0.72
        const mid = f.z > 0.38
        const size = near ? 15 : mid ? 11 : 9
        const glyph = near ? '*' : mid ? '+' : '.'
        const twinkle = 0.75 + 0.25 * Math.sin(t * 0.004 + f.glint * 20)
        const alpha = Math.min(1, (0.4 + f.z * 0.75) * twinkle)
        ctx.font = `${near ? 700 : 500} ${size}px ${MONO}`
        ctx.fillStyle = near ? `rgba(244, 250, 255, ${alpha})` : `rgba(168, 205, 255, ${alpha})`
        ctx.fillText(glyph, f.x, f.y)
      }

      // The drift: denser glyphs at the bottom, lighter at the crest.
      ctx.font = `700 9px ${MONO}`
      const row = 5
      for (let i = 0; i < drift.length; i++) {
        const height = drift[i]
        const x = i * CELL + CELL / 2
        for (let y = 0; y < height; y += row) {
          const depth = y / Math.max(height, 1)
          const glyph = depth > 0.7 ? '.' : depth > 0.35 ? ':' : '='
          const shimmer = 0.85 + 0.15 * Math.sin(t * 0.002 + i * 0.7 + y)
          ctx.fillStyle = `rgba(232, 244, 255, ${(0.85 - depth * 0.5) * shimmer})`
          ctx.fillText(glyph, x, h - y - row / 2)
        }
      }
    }

    resize()

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      pointer.active = x >= 0 && y >= 0 && x <= rect.width && y <= rect.height
      pointer.vx = x - pointer.x
      pointer.x = x
      pointer.y = y
    }
    const onLeave = () => {
      pointer.active = false
    }

    if (still) {
      for (let k = 0; k < 120; k++) step(k * 33, 1 / FPS)
      draw(0)
      const ro = new ResizeObserver(() => {
        resize()
        draw(0)
      })
      ro.observe(canvas)
      return () => ro.disconnect()
    }

    let raf = 0
    let last = 0
    const loop = (t: number) => {
      raf = requestAnimationFrame(loop)
      if (t - last < 1000 / FPS) return
      const dt = Math.min(0.1, (t - last) / 1000)
      last = t
      step(t, dt)
      draw(t)
    }
    const start = () => {
      cancelAnimationFrame(raf)
      last = performance.now()
      raf = requestAnimationFrame(loop)
    }
    const onVisibility = () => (document.hidden ? cancelAnimationFrame(raf) : start())

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onMove, { passive: true })
    window.addEventListener('pointerup', onLeave, { passive: true })
    document.addEventListener('visibilitychange', onVisibility)
    start()

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onMove)
      window.removeEventListener('pointerup', onLeave)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [still])

  return <canvas ref={ref} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
}
